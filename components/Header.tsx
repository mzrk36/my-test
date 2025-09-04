
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="bg-slate-900/60 backdrop-blur-sm sticky top-0 z-10 border-b border-slate-700/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-center">
        <h1 className="text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-500">
          Moja Loveable
        </h1>
        <span className="ml-3 text-sm font-medium text-slate-400 hidden sm:block">YouTube SEO Assistant</span>
      </div>
    </header>
  );
};
