import React from 'react';
import { AnatomicalFact } from '../types';
import { Icons } from './Icons';

interface InfoCardProps {
  fact: AnatomicalFact;
  index: number;
}

const InfoCard: React.FC<InfoCardProps> = ({ fact, index }) => {
  return (
    <div 
      className="glass-panel p-6 rounded-[1.5rem] hover:bg-white/80 transition-all duration-700 group cursor-default border border-white/40"
      style={{ animationDelay: `${index * 150}ms` }}
    >
      <div className="flex items-center justify-between mb-4">
        <div className={`
            w-6 h-6 rounded-full flex items-center justify-center
            ${fact.category === 'Skeletal' ? 'bg-blue-50 text-blue-600' : 'bg-gray-100 text-gray-600'}
        `}>
            <div className="w-1.5 h-1.5 rounded-full bg-current"></div>
        </div>
        <span className="text-[9px] font-bold uppercase tracking-widest text-gray-400/80">
            {fact.category}
        </span>
      </div>
      
      <h3 className="text-sm font-semibold text-[#1D1D1F] mb-2 group-hover:text-blue-600 transition-colors tracking-tight">
        {fact.title}
      </h3>
      <p className="text-[11px] text-gray-500 leading-relaxed font-medium">
        {fact.description}
      </p>
    </div>
  );
};

export default InfoCard;