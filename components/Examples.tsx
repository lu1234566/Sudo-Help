import React from 'react';
import { examples } from '../constants';
import { LightbulbIcon } from './icons/LightbulbIcon';

type Example = typeof examples[0];

interface ExamplesProps {
  onSelectExample: (example: Example) => void;
}

export const Examples: React.FC<ExamplesProps> = ({ onSelectExample }) => {
  return (
    <div className="space-y-4">
        <h2 className="text-xl font-semibold text-slate-200 border-b border-slate-700 pb-2">Exemplos Iniciais</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {examples.map((example, index) => (
                <button
                    key={index}
                    onClick={() => onSelectExample(example)}
                    className="p-4 bg-slate-800/50 rounded-lg text-left hover:bg-slate-800 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                    <p className="font-semibold text-indigo-400">{example.title}</p>
                    <p className="mt-2 text-sm text-slate-400 line-clamp-3">{example.storyIdea}</p>
                </button>
            ))}
        </div>
    </div>
  );
};
