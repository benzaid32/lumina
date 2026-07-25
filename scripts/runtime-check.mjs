import { spawn } from 'node:child_process';
import { writeFileSync } from 'node:fs';

const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const port = 9227;
const profilePath = 'C:\\Users\\pc\\Desktop\\lumina-main\\artifacts\\edge-runtime-check';
const screenshotPath = 'C:\\Users\\pc\\Desktop\\lumina-main\\artifacts\\lumina-mobile-emulated.png';
const targetUrl = 'http://127.0.0.1:4175/';

const delay = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds));

const edge = spawn(
  edgePath,
  [
    '--headless=new',
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${profilePath}`,
    '--no-first-run',
    '--disable-background-networking',
    targetUrl,
  ],
  { stdio: 'ignore' },
);

let socket;

try {
  let targets;
  for (let attempt = 0; attempt < 40; attempt += 1) {
    try {
      targets = await fetch(`http://127.0.0.1:${port}/json/list`).then((response) => response.json());
      if (targets.length) break;
    } catch {
      // Edge is still starting.
    }
    await delay(100);
  }

  const page = targets?.find((target) => target.type === 'page');
  if (!page) throw new Error('Could not find an Edge page target.');

  socket = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    socket.addEventListener('open', resolve, { once: true });
    socket.addEventListener('error', reject, { once: true });
  });

  let requestId = 0;
  const pending = new Map();

  socket.addEventListener('message', (event) => {
    const message = JSON.parse(event.data);
    const handler = pending.get(message.id);
    if (!handler) return;
    pending.delete(message.id);
    if (message.error) handler.reject(new Error(message.error.message));
    else handler.resolve(message.result);
  });

  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      requestId += 1;
      pending.set(requestId, { resolve, reject });
      socket.send(JSON.stringify({ id: requestId, method, params }));
    });

  await send('Page.enable');
  await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride', {
    width: 390,
    height: 844,
    deviceScaleFactor: 1,
    mobile: true,
  });
  await send('Page.reload', { ignoreCache: true });
  await delay(900);

  const evaluate = async (expression) => {
    const result = await send('Runtime.evaluate', {
      expression,
      returnByValue: true,
      awaitPromise: true,
    });
    return result.result.value;
  };

  await evaluate('window.scrollTo(0, 0); true');

  const layout = await evaluate(`(() => {
    const scanner = document.querySelector('.scanner');
    const rect = scanner.getBoundingClientRect();
    const headerRect = document.querySelector('.site-header').getBoundingClientRect();
    const titleRect = document.querySelector('h1').getBoundingClientRect();
    const overflow = [...document.querySelectorAll('body *')]
      .map((element) => {
        const box = element.getBoundingClientRect();
        return {
          name: element.className || element.tagName,
          left: Math.round(box.left),
          right: Math.round(box.right),
          width: Math.round(box.width),
        };
      })
      .filter((box) => box.left < -1 || box.right > window.innerWidth + 1)
      .slice(0, 8);

    return {
      innerWidth: window.innerWidth,
      documentWidth: document.documentElement.scrollWidth,
      scrollX: window.scrollX,
      scrollY: window.scrollY,
      overflow,
      header: {
        top: Math.round(headerRect.top),
        height: Math.round(headerRect.height),
      },
      title: {
        top: Math.round(titleRect.top),
        height: Math.round(titleRect.height),
      },
      scanner: {
        left: Math.round(rect.left),
        top: Math.round(rect.top),
        width: Math.round(rect.width),
        height: Math.round(rect.height),
      },
    };
  })()`);

  const start = {
    x: layout.scanner.left + layout.scanner.width * 0.2,
    y: layout.scanner.top + layout.scanner.height * 0.55,
  };
  const end = {
    x: layout.scanner.left + layout.scanner.width * 0.78,
    y: layout.scanner.top + layout.scanner.height * 0.42,
  };

  await send('Input.dispatchMouseEvent', {
    type: 'mouseMoved',
    x: start.x,
    y: start.y,
  });

  const startedAt = performance.now();
  const pointerEvents = [];
  for (let index = 0; index < 120; index += 1) {
    const progress = index / 119;
    pointerEvents.push(send('Input.dispatchMouseEvent', {
      type: 'mouseMoved',
      x: start.x + (end.x - start.x) * progress,
      y: start.y + (end.y - start.y) * progress,
    }));
  }
  await Promise.all(pointerEvents);
  await delay(50);

  const scannerState = await evaluate(`(() => {
    const scanner = document.querySelector('.scanner');
    return {
      active: scanner.dataset.active,
      scanX: scanner.style.getPropertyValue('--scan-x'),
      scanY: scanner.style.getPropertyValue('--scan-y'),
      xrayOpacity: getComputedStyle(document.querySelector('.scanner__xray-layer')).opacity,
      reactCommitsOnMove: 'none — pointer coordinates are written directly to CSS properties',
    };
  })()`);

  const screenshot = await send('Page.captureScreenshot', {
    format: 'png',
    captureBeyondViewport: false,
  });
  writeFileSync(screenshotPath, Buffer.from(screenshot.data, 'base64'));

  await evaluate(`document.querySelector('.scanner__mode').click(); true`);
  await delay(50);
  const controlTest = await evaluate(`(() => {
    const scanner = document.querySelector('.scanner');
    const xray = document.querySelector('.scanner__xray-layer');
    const button = document.querySelector('.scanner__mode');
    return {
      fullXray: scanner.dataset.fullXray,
      maskImage: getComputedStyle(xray).maskImage,
      pressed: button.getAttribute('aria-pressed'),
    };
  })()`);

  await evaluate(`document.querySelectorAll('.specimen-nav__item')[1].click(); true`);
  await delay(50);
  const selectionTest = await evaluate(`(() => ({
    title: document.querySelector('h1').textContent,
    selected: document.querySelector('.specimen-nav__item[aria-current="true"] strong').textContent,
    image: document.querySelector('.scanner__image').getAttribute('src'),
  }))()`);

  console.log(JSON.stringify({
    layout,
    pointerTest: {
      events: 120,
      dispatchMilliseconds: Math.round((performance.now() - startedAt) * 10) / 10,
      ...scannerState,
    },
    controlTest,
    selectionTest,
    screenshotPath,
  }, null, 2));
} finally {
  if (socket?.readyState === WebSocket.OPEN) socket.close();
  edge.kill();
}
