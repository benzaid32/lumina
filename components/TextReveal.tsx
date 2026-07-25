import React from 'react';

interface TextRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

const TextReveal: React.FC<TextRevealProps> = ({ children, className = '', delay = 0 }) => {
  return (
    <div className={`overflow-hidden ${className}`}>
      <div 
        className="animate-reveal"
        style={{ 
          animationDelay: `${delay}ms`,
          // Ensure it starts hidden but layout is preserved
          opacity: 0,
          transform: 'translateY(100%)'
        }}
      >
        {children}
      </div>
    </div>
  );
};

export default TextReveal;
