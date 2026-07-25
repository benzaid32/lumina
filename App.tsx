import React, { useMemo, useState } from 'react';
import ComparisonSlider from './components/ComparisonSlider';
import Footer from './components/Footer';
import InfoCard from './components/InfoCard';
import { getAnatomicalFacts } from './data/anatomy';
import type { AnimalData } from './types';

const ANIMALS: AnimalData[] = [
  {
    id: 'cow',
    name: 'Cow',
    scientificName: 'Bos taurus',
    description: 'A visual comparison of bovine external form and skeletal structure.',
    imageNormal: '/specimens/cow-surface.png',
    imageXray: '/specimens/cow-anatomy.jpg',
    series: 'Bovine anatomy',
  },
  {
    id: 'elephant',
    name: 'Elephant',
    scientificName: 'Loxodonta',
    description: 'A visual comparison of elephant external form and skeletal structure.',
    imageNormal: '/specimens/elephant-surface.png',
    imageXray: '/specimens/elephant-anatomy.jpg',
    series: 'Proboscidean anatomy',
  },
  {
    id: 'shark',
    name: 'Shark',
    scientificName: 'Selachimorpha',
    description: 'A visual comparison of shark external form and cartilaginous anatomy.',
    imageNormal: '/specimens/shark-surface.png',
    imageXray: '/specimens/shark-anatomy.jpg',
    series: 'Marine anatomy',
  },
  {
    id: 'cat',
    name: 'Cat',
    scientificName: 'Felis catus',
    description: 'A visual comparison of feline external form and skeletal structure.',
    imageNormal: '/specimens/cat-surface.png',
    imageXray: '/specimens/cat-anatomy.jpg',
    series: 'Feline anatomy',
  },
];

const App: React.FC = () => {
  const [selectedId, setSelectedId] = useState(ANIMALS[0].id);
  const selectedIndex = ANIMALS.findIndex((animal) => animal.id === selectedId);
  const selectedAnimal = ANIMALS[selectedIndex];
  const facts = useMemo(
    () => getAnatomicalFacts(selectedAnimal.name),
    [selectedAnimal.name],
  );

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Lumina Anatomia home">
          <span>Lumina</span>
          <span>Anatomia</span>
        </a>

        <div className="header-meta">
          <span>Interactive anatomy study</span>
          <a href="https://benzaid.vercel.app/" target="_blank" rel="noreferrer">
            By Said Benzaid <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>

      <main id="top">
        <section className="introduction" aria-labelledby="specimen-title">
          <p className="section-index">
            Specimen {String(selectedIndex + 1).padStart(2, '0')} / {String(ANIMALS.length).padStart(2, '0')}
            <span>{selectedAnimal.series}</span>
          </p>

          <div className="introduction__copy">
            <h1 id="specimen-title">{selectedAnimal.scientificName}</h1>
            <div>
              <p>{selectedAnimal.description}</p>
              <p className="interaction-note">
                Move across the image to reveal the anatomical layer. Use the button for a complete view.
              </p>
            </div>
          </div>
        </section>

        <nav className="specimen-nav" aria-label="Choose a specimen">
          {ANIMALS.map((animal, index) => {
            const isSelected = animal.id === selectedAnimal.id;

            return (
              <button
                key={animal.id}
                type="button"
                className="specimen-nav__item"
                aria-current={isSelected ? 'true' : undefined}
                onClick={() => setSelectedId(animal.id)}
              >
                <span>{String(index + 1).padStart(2, '0')}</span>
                <strong>{animal.name}</strong>
                <em>{animal.scientificName}</em>
              </button>
            );
          })}
        </nav>

        <figure className="viewer">
          <ComparisonSlider
            key={selectedAnimal.id}
            imageNormal={selectedAnimal.imageNormal}
            imageXray={selectedAnimal.imageXray}
            subject={selectedAnimal.name}
          />
          <figcaption>
            <span>Pointer, touch, and keyboard supported</span>
            <span>Reference illustration — not diagnostic imagery</span>
          </figcaption>
        </figure>

        <section className="field-notes" aria-labelledby="field-notes-title">
          <div className="field-notes__heading">
            <p className="section-index">Field notes</p>
            <h2 id="field-notes-title">Three structural details</h2>
          </div>

          <div className="field-notes__list">
            {facts.map((fact, index) => (
              <InfoCard key={fact.title} fact={fact} index={index} />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default App;
