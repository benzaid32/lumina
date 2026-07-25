import type { AnatomicalFact } from '../types';

const FACTS: Record<string, AnatomicalFact[]> = {
  Cow: [
    {
      title: 'Reticulorumen',
      description: 'The reticulum and rumen form the main fermentation chamber, where microbes break down fibrous plant material.',
      category: 'General',
    },
    {
      title: 'Cloven hoof',
      description: 'Body weight is carried primarily through the third and fourth digits of each foot.',
      category: 'Skeletal',
    },
    {
      title: 'Nuchal ligament',
      description: 'A strong elastic ligament helps support the head and reduces muscular effort while grazing.',
      category: 'Muscular',
    },
  ],
  Elephant: [
    {
      title: 'Graviportal limbs',
      description: 'Column-like limbs place the major bones beneath the body to support a very large mass.',
      category: 'Skeletal',
    },
    {
      title: 'Pneumatized skull',
      description: 'Air-filled spaces reduce skull weight while leaving room for broad muscle attachments.',
      category: 'Skeletal',
    },
    {
      title: 'Muscular hydrostat',
      description: 'The trunk has no bones; tightly arranged muscle groups provide both strength and precise movement.',
      category: 'Muscular',
    },
  ],
  Shark: [
    {
      title: 'Calcified cartilage',
      description: 'The skeleton is cartilaginous, with mineralized regions that add stiffness without forming true bone.',
      category: 'Skeletal',
    },
    {
      title: 'Dermal denticles',
      description: 'Tooth-like scales cover the skin and help manage water flow close to the body.',
      category: 'General',
    },
    {
      title: 'Mobile jaws',
      description: 'In many sharks, the jaws are suspended from the skull in a way that allows forward movement during a bite.',
      category: 'Skeletal',
    },
  ],
  Cat: [
    {
      title: 'Reduced clavicle',
      description: 'The small clavicle is not rigidly joined to other bones, allowing a long, flexible stride.',
      category: 'Skeletal',
    },
    {
      title: 'Flexible spine',
      description: 'Highly mobile vertebral joints let the back extend and flex substantially during running and jumping.',
      category: 'Skeletal',
    },
    {
      title: 'Retractable claws',
      description: 'Elastic ligaments hold most claws off the ground until digital muscles extend them.',
      category: 'Muscular',
    },
  ],
};

export const getAnatomicalFacts = (subject: string): AnatomicalFact[] =>
  FACTS[subject] ?? FACTS.Cow;
