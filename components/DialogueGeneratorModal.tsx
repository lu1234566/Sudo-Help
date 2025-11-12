import React, { useState } from 'react';
// Assuming geminiService has a function for this
// import { generateDialogue } from '../services/geminiService';
import { DialogueIcon } from './icons/DialogueIcon';

interface DialogueGeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
  // TODO: Add bible data prop
}

export const DialogueGeneratorModal: React.FC<DialogueGeneratorModalProps> = ({ isOpen, onClose }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState('');
  
  if (!isOpen) return null;

  const handleGenerate = async () => {
    setIsLoading(true);
    // const dialogue = await generateDialogue(...);
    // setResult(dialogue);
    setResult("Personagem A: Olá!\\nPersonagem B: Olá, como vai?");
    setIsLoading(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm" aria-hidden="true"></div>
        <div className="relative w-full max-w-2xl transform rounded-xl bg-slate-800 text-left shadow-2xl ring-1 ring-white/10 flex flex-col" onClick={e => e.stopPropagation()}>
            <div className="p-6 border-b border-slate-700">
                <h2 className="text-xl font-bold text-white">Gerador de Diálogo</h2>
            </div>
            <div className="p-6 space-y-4 flex-grow overflow-y-auto">
                {/* Inputs for characters, situation, etc. would go here */}
                {isLoading ? <p>Gerando...</p> : <pre className="whitespace-pre-wrap font-sans bg-slate-900/50 p-4 rounded-md">{result || "O diálogo gerado aparecerá aqui."}</pre>}
            </div>
            <div className="bg-slate-800/50 px-6 py-4 rounded-b-xl flex justify-between border-t border-slate-700">
                <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 text-sm font-medium rounded-md bg-slate-600 text-slate-200 hover:bg-slate-500 transition-colors"
                >
                    Fechar
                </button>
                 <button onClick={handleGenerate} className="px-4 py-2 text-sm font-medium rounded-md bg-indigo-600 text-white hover:bg-indigo-500">
                    Gerar
                </button>
            </div>
        </div>
    </div>
  );
};
