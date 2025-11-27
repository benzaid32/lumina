export interface AnatomicalFact {
  title: string;
  description: string;
  category: 'Skeletal' | 'Muscular' | 'General';
}

export interface AnimalData {
  id: string;
  name: string;
  scientificName: string;
  description: string;
  imageNormal: string;
  imageXray: string;
  series: string;
}

export interface ComparisonData {
  subject: string;
  imageUrl: string;
  facts: AnatomicalFact[];
}

export enum ViewMode {
  REALISTIC = 'REALISTIC',
  ANATOMICAL = 'ANATOMICAL'
}