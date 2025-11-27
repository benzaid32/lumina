import { GoogleGenAI, Type } from "@google/genai";
import { AnatomicalFact } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

const FALLBACK_DATA: Record<string, AnatomicalFact[]> = {
  "Cow": [
      {
        title: "Reticulo-Rumen",
        description: "Four-chambered gastric system facilitating cellulose fermentation.",
        category: "General"
      },
      {
        title: "Artiodactyl Limb",
        description: "Weight-bearing axis via third and fourth digits for stability.",
        category: "Skeletal"
      },
      {
        title: "Nuchal Ligament",
        description: "Elastin-rich support for cranial mass during grazing.",
        category: "Muscular"
      }
  ],
  "Elephant": [
      {
        title: "Graviportal Limbs",
        description: "Columnar structure distributing massive compressive forces.",
        category: "Skeletal"
      },
      {
        title: "Pneumatized Skull",
        description: "Honeycombed air cells reducing mass without losing strength.",
        category: "Skeletal"
      },
      {
        title: "Proboscis Hydrostat",
        description: "Muscular trunk with 40,000 fascicles for precise manipulation.",
        category: "Muscular"
      }
  ],
  "Shark": [
      {
        title: "Prismatic Calcification",
        description: "Tessellated cartilage providing rigid yet lightweight support.",
        category: "Skeletal"
      },
      {
        title: "Dermal Denticles",
        description: "Microscopic scales reducing drag for silent locomotion.",
        category: "General"
      },
      {
        title: "Hyostylic Jaw",
        description: "Loose cranial attachment enabling jaw extension.",
        category: "Skeletal"
      }
  ],
  "Cat": [
      {
        title: "Floating Clavicle",
        description: "Vestigial bone enabling extreme scapular compression.",
        category: "Skeletal"
      },
      {
        title: "Righting Reflex",
        description: "Vestibular system allowing mid-air reorientation.",
        category: "General"
      },
      {
        title: "Fast-Twitch Fibers",
        description: "Myofibers specialized for explosive anaerobic power.",
        category: "Muscular"
      }
  ]
};

export const fetchAnatomicalFacts = async (subject: string): Promise<AnatomicalFact[]> => {
  // Simulate system delay
  await new Promise(resolve => setTimeout(resolve, 1200));

  if (!apiKey) {
    return FALLBACK_DATA[subject] || FALLBACK_DATA["Cow"];
  }

  try {
    return FALLBACK_DATA[subject] || FALLBACK_DATA["Cow"];
  } catch (error) {
    console.error("Gemini API Error:", error);
    return FALLBACK_DATA[subject] || [];
  }
};