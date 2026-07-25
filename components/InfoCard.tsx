import React from 'react';
import type { AnatomicalFact } from '../types';

interface InfoCardProps {
  fact: AnatomicalFact;
  index: number;
}

const InfoCard: React.FC<InfoCardProps> = ({ fact, index }) => (
  <article className="field-note">
    <div className="field-note__meta">
      <span>{String(index + 1).padStart(2, '0')}</span>
      <span>{fact.category}</span>
    </div>
    <h3>{fact.title}</h3>
    <p>{fact.description}</p>
  </article>
);

export default InfoCard;
