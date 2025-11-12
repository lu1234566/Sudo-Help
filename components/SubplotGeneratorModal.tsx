import React, { useState } from 'react';
// import { generateSubplots } from '../services/geminiService';
import { BranchIcon } from './icons/BranchIcon';

interface SubplotGeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
  storyIdea: string;
}

export const SubplotGeneratorModal: React.FC<SubplotGeneratorModalProps> = ({ isOpen, onClose, storyIdea }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<string[]>([]);
  
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm" aria-hidden="true"></div>
        <div className="relative w-full max-w-2xl transform rounded-xl bg-slate-800 text-left shadow-2xl ring-1 ring-white/10 flex flex-col" onClick={e => e.stopPropagation()}>
            <div className="p-6 border-b border-slate-700">
                <h2 className="text-xl font-bold text-white">Gerador de Subtramas</h2>
            </div>
            <div className="p-6 flex-grow overflow-y-auto">
                <p>As subtramas geradas aparecerão aqui.</p>
            </div>
            <div className="bg-slate-800/50 px-6 py-4 rounded-b-xl flex justify-end border-t border-slate-700">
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
