import React, { useState, useEffect } from 'react';
import { analyzeStyleConsistency } from '../services/geminiService';
import { StyleConsistencyReport, NarrativeTone } from '../types';
import { TuneIcon } from './icons/TuneIcon';

interface StyleTunerModalProps {
  isOpen: boolean;
  onClose: () => void;
  bible: Record<string, any>;
  narrativeTone: NarrativeTone;
}

export const StyleTunerModal: React.FC<StyleTunerModalProps> = ({ isOpen, onClose, bible, narrativeTone }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [report, setReport] = useState<StyleConsistencyReport | null>(null);

  useEffect(() => {
    if (isOpen) {
      const generate = async () => {
        setIsLoading(true);
        setError(null);
        setReport(null);
        try {
          const result = await analyzeStyleConsistency(bible, narrativeTone);
          setReport(result);
        } catch (err) {
          const errorMessage = err instanceof Error ? err.message : "Ocorreu um erro desconhecido.";
          setError(`Não foi possível analisar o estilo. ${errorMessage}`);
        } finally {
          setIsLoading(false);
        }
      };
      generate();
    }
  }, [isOpen, bible, narrativeTone]);

  if (!isOpen) return null;

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center h-full p-8 text-center">
          <TuneIcon className="w-12 h-12 text-purple-400 animate-pulse" />
          <p className="mt-4 text-slate-300">Calibrando a ressonância estilística...</p>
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
    if (report) {
      return (
        <div className="p-6 sm:p-8 space-y-6">
          <div className="bg-slate-900/50 p-4 sm:p-6 rounded-lg border border-slate-700">
            <h3 className="font-semibold text-purple-400">Diagnóstico da Voz</h3>
            <p className="mt-2 text-sm text-slate-300">{report.summary}</p>
          </div>
          <div>
            <h3 className="font-semibold text-purple-400 mb-3">Sugestões de Sintonia</h3>
            <ul className="space-y-4">
              {report.suggestions.map((item, index) => (
                <li key={index} className="border-t border-slate-700/50 pt-3">
                  <p className="font-semibold text-slate-200">{item.area}</p>
                  <blockquote className="mt-1 border-l-4 border-slate-600 pl-3 text-sm italic text-slate-400">"{item.quote}"</blockquote>
                  <p className="mt-2 text-sm text-purple-300"><span className="font-semibold">Sugestão:</span> {item.suggestion}</p>
                </li>
              ))}
            </ul>
          </div>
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
          <h2 className="text-xl font-bold text-white">Sintonia da Voz</h2>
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