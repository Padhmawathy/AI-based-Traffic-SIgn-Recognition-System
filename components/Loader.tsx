
import React from 'react';

interface LoaderProps {
    small?: boolean;
}

export const Loader: React.FC<LoaderProps> = ({ small = false }) => {
  const sizeClasses = small ? 'h-5 w-5 border-2' : 'h-12 w-12 border-4';
  return (
    <div className="flex justify-center items-center">
      <div
        className={`${sizeClasses} border-slate-500 border-t-teal-400 rounded-full animate-spin`}
      ></div>
    </div>
  );
};
