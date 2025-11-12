import React, { useState, useEffect, useMemo } from 'react';
import { generateGlossary } from '../services/geminiService';
import { Glossary } from '../types';
import { GlossaryIcon } from './icons/GlossaryIcon';

interface GlossaryModalProps {
  isOpen: boolean;
  onClose: () => void;
  bible: Record<string, any>;
}

export const GlossaryModal: React.FC<GlossaryModalProps> = ({ isOpen, onClose, bible }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [glossary, setGlossary] = useState<Glossary | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (isOpen) {
      const generate = async () => {
        setIsLoading(true);
        setError(null);
        setGlossary(null);
        try {
          const result = await generateGlossary(bible);
          setGlossary(result);
        } catch (err) {
          const errorMessage = err instanceof Error ? err.message : "Ocorreu um erro desconhecido.";
          setError(`Não foi possível gerar o glossário. ${errorMessage}`);
        } finally {
          setIsLoading(false);
        }
      };
      generate();
    }
  }, [isOpen, bible]);
  
  const filteredGlossary = useMemo(() => {
      if (!glossary) return [];
      // FIX: Added a type guard to ensure `description` is a string before calling `toLowerCase`.
      return Object.entries(glossary).filter(([term, description]) => 
          term.toLowerCase().includes(searchTerm.toLowerCase()) || 
          (typeof description === 'string' && description.toLowerCase().includes(searchTerm.toLowerCase()))
      ).sort(([a], [b]) => a.localeCompare(b));
  }, [glossary, searchTerm]);

  if (!isOpen) return null;

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center h-full p-8 text-center">
          <GlossaryIcon className="w-12 h-12 text-sky-400 animate-pulse" />
          <p className="mt-4 text-slate-300">Catalogando os segredos do seu léxico...</p>
        </div>
      );
    }
    if (error) {
      return (
        <div className="flex items-center justify-center h-full p-8 text-center bg-red-900/20 rounded-lg">
          <p className="text-red-300">{error}</p>
        </div>
      );
    }
    if (glossary) {
      return (
        <div className="p-6 sm:p-8 space-y-4">
            <input 
                type="text"
                placeholder="Pesquisar no glossário..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="w-full rounded-md border-0 bg-slate-900/80 py-2 px-3 text-slate-200 ring-1 ring-inset ring-slate-600 focus:ring-2 focus:ring-sky-500"
            />
          <ul className="space-y-3">
            {filteredGlossary.length > 0 ? filteredGlossary.map(([term, description]) => (
              <li key={term} className="border-b border-slate-700/50 pb-3">
                <p className="font-semibold text-sky-400">{term}</p>
                <p className="text-sm text-slate-300">{description as string}</p>
              </li>
            )) : (
                <li className="text-center text-slate-400 py-8">Nenhum resultado encontrado.</li>
            )}
          </ul>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm" aria-hidden="true"></div>
      <div className="relative w-full max-w-2xl transform rounded-xl bg-slate-800 text-left shadow-2xl ring-1 ring-white/10 flex flex-col" style={{ maxHeight: '90vh' }} onClick={e => e.stopPropagation()}>
        <div className="p-6 border-b border-slate-700 flex-shrink-0">
          <h2 className="text-xl font-bold text-white">Léxico Secreto</h2>
        </div>
        <div className="flex-grow overflow-y-auto">
          {renderContent()}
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