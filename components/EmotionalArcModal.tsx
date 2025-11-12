import React, { useState, useEffect } from 'react';
import { analyzeEmotionalArc } from '../services/geminiService';
import { EmotionalArc, GeneratedStory } from '../types';
import { ChartLineIcon } from './icons/ChartLineIcon';
import { LineChart } from './LineChart';

interface EmotionalArcModalProps {
  isOpen: boolean;
  onClose: () => void;
  story: GeneratedStory;
}

export const EmotionalArcModal: React.FC<EmotionalArcModalProps> = ({ isOpen, onClose, story }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [arc, setArc] = useState<EmotionalArc | null>(null);

  useEffect(() => {
    if (isOpen) {
      const generate = async () => {
        setIsLoading(true);
        setError(null);
        setArc(null);
        try {
          const result = await analyzeEmotionalArc(story);
          setArc(result);
        } catch (err) {
          const errorMessage = err instanceof Error ? err.message : "Ocorreu um erro desconhecido.";
          setError(`Não foi possível analisar o arco emocional. ${errorMessage}`);
        } finally {
          setIsLoading(false);
        }
      };
      generate();
    }
  }, [isOpen, story]);

  if (!isOpen) return null;

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center h-full p-8 text-center">
          <ChartLineIcon className="w-12 h-12 text-teal-400 animate-pulse" />
          <p className="mt-4 text-slate-300">Analisando o ritmo da sua história...</p>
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
    if (arc) {
      return (
        <div className="p-6 sm:p-8 space-y-6">
          <div className="bg-slate-900/50 p-4 sm:p-6 rounded-lg border border-slate-700">
            <h3 className="font-semibold text-teal-400 mb-4">Gráfico do Arco Emocional</h3>
            <LineChart data={arc.arcData} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
                <h3 className="font-semibold text-teal-400">Análise do Ritmo</h3>
                <p className="mt-2 text-sm text-slate-300">{arc.analysis}</p>
             </div>
             <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
                <h3 className="font-semibold text-teal-400">Sugestão da IA</h3>
                <p className="mt-2 text-sm text-slate-300">{arc.suggestion}</p>
             </div>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm" aria-hidden="true"></div>
      <div className="relative w-full max-w-3xl transform rounded-xl bg-slate-800 text-left shadow-2xl ring-1 ring-white/10 flex flex-col" style={{ maxHeight: '90vh' }} onClick={e => e.stopPropagation()}>
        <div className="p-6 border-b border-slate-700 flex-shrink-0">
          <h2 className="text-xl font-bold text-white">Análise de Arco Emocional</h2>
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
