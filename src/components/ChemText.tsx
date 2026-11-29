import React from 'react';

interface ChemTextProps {
  text: string;
  className?: string;
}

/**
 * Safely renders chemical formulas, ion charges, reaction arrows, and scientific exponents
 * into React elements with proper <sub> and <sup> formatting.
 */
export const ChemText: React.FC<ChemTextProps> = ({ text, className }) => {
  const normalized = text.replace(/->/g, '→');

  // Split by scientific notation exponents (10^-4), ion charges (^2+, ^-), or chemical subscripts (H2O, SO4, Ca(OH)2)
  const tokenRegex = /(10\^[+-]?\d+|\^\d*[+-]|[A-Za-z\)]\d+)/g;
  const parts = normalized.split(tokenRegex);

  return (
    <span className={className}>
      {parts.map((part, idx) => {
        if (!part) return null;

        if (part.startsWith('10^')) {
          const exp = part.slice(3);
          return (
            <React.Fragment key={idx}>
              10<sup>{exp}</sup>
            </React.Fragment>
          );
        }

        if (part.startsWith('^')) {
          const charge = part.slice(1);
          return <sup key={idx}>{charge}</sup>;
        }

        const subMatch = part.match(/^([A-Za-z\)])(\d+)$/);
        if (subMatch) {
          return (
            <React.Fragment key={idx}>
              {subMatch[1]}
              <sub>{subMatch[2]}</sub>
            </React.Fragment>
          );
        }

        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </span>
  );
};
