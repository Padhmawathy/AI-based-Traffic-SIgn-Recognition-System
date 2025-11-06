
import React from 'react';
import { TrafficSignIcon } from './icons/TrafficSignIcon';

export const Header: React.FC = () => {
  return (
    <header className="bg-slate-800/50 backdrop-blur-sm border-b border-slate-700 shadow-lg sticky top-0 z-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center md:justify-start h-20">
          <div className="flex items-center">
            <TrafficSignIcon className="h-10 w-10 text-teal-400" />
            <h1 className="ml-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              AI Traffic Sign Recognizer
            </h1>
          </div>
        </div>
      </div>
    </header>
  );
};
