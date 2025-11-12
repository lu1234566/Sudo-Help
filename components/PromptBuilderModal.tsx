import React, { useState, useMemo } from 'react';
import { PromptExample } from '../types';
import { PROMPT_EXAMPLES } from '../services/promptExamples';
import { LightbulbIcon } from './icons/LightbulbIcon';

interface PromptBuilderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPrompt: (promptText: string) => void;
}

export const PromptBuilderModal: React.FC<PromptBuilderModalProps> = ({ isOpen, onClose, onSelectPrompt }) => {
  const genres = useMemo(() => Array.from(new Set(PROMPT_EXAMPLES.map(p => p.genre))), []);
  const [activeTab, setActiveTab] = useState(genres[0]);

  if (!isOpen) return null;

  const filteredExamples = PROMPT_EXAMPLES.filter(p => p.genre === activeTab);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm" aria-hidden="true"></div>
        <div 
            className="relative w-full max-w-4xl transform rounded-xl bg-slate-800 text-left shadow-2xl ring-1 ring-white/10 flex flex-col"
            style={{ height: '90vh' }}
            onClick={e => e.stopPropagation()}
        >
            <div className="p-6 border-b border-slate-700 flex-shrink-0">
                <h2 className="text-xl font-bold text-white">Inspiração para Prompts</h2>
                <p className="text-sm text-slate-400 mt-1">Aprenda a criar ideias de histórias ricas e eficazes com estes exemplos.</p>
            </div>

            <div className="flex-grow flex flex-col md:flex-row overflow-hidden">
                <div className="w-full md:w-1/4 border-b md:border-b-0 md:border-r border-slate-700 flex-shrink-0 overflow-y-auto">
                    <nav className="p-4 space-y-2">
                        {genres.map(genre => (
                            <button
                                key={genre}
                                onClick={() => setActiveTab(genre)}
                                className={`w-full text-left px-3 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === genre ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:bg-slate-700'}`}
                            >
                                {genre}
                            </button>
                        ))}
                    </nav>
                </div>
                
                <div className="flex-grow p-6 overflow-y-auto">
                    <div className="space-y-6">
                        {filteredExamples.map((example, index) => (
                            <div key={index} className="p-5 bg-slate-900/50 rounded-lg border border-slate-700">
                                <h3 className="font-semibold text-lg text-indigo-400">{example.title}</h3>
                                <div className="mt-4 p-4 bg-slate-800 rounded-md">
                                    <p className="text-slate-300 italic leading-relaxed font-serif">"{example.prompt}"</p>
                                </div>
                                <div className="mt-4 p-4 bg-emerald-900/20 rounded-lg border border-emerald-500/30">
                                    <h4 className="flex items-center gap-2 text-sm font-semibold text-emerald-300">
                                        <LightbulbIcon className="w-5 h-5" />
                                        Por que funciona?
                                    </h4>
                                    <p className="mt-2 text-sm text-emerald-200/80">{example.explanation}</p>
                                </div>
                                <div className="mt-4 text-right">
                                    <button
                                        onClick={() => onSelectPrompt(example.prompt)}
                                        className="px-4 py-2 text-sm font-medium rounded-md bg-indigo-600 text-white hover:bg-indigo-500 transition-colors"
                                    >
                                        Usar este exemplo
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="bg-slate-800/50 px-6 py-4 rounded-b-xl flex justify-end border-t border-slate-700 flex-shrink-0">
                <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 text-sm font-medium rounded-md bg-slate-600 text-slate-200 hover:bg-slate-500 transition-colors"
                >
                    Fechar
                </button>
            </div>
        </div>
    </div>
  );
};
