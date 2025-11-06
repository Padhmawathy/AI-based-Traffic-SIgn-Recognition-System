
import React from 'react';

interface ResultDisplayProps {
  result: string;
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ result }) => {
  return (
    <div className="w-full h-full p-4 text-slate-200">
      <pre className="whitespace-pre-wrap font-sans text-base leading-relaxed break-words">
        {result}
      </pre>
    </div>
  );
};
