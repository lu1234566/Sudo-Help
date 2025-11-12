import React, { useState, useEffect } from 'react';
import { generateSoundscape } from '../services/geminiService';
import { Soundscape } from '../types';
import { SoundWaveIcon } from './icons/SoundWaveIcon';
import { MusicNoteIcon } from './icons/MusicNoteIcon';

interface SoundscapeModalProps {
  isOpen: boolean;
  onClose: () => void;
  storyIdea: string;
}

export const SoundscapeModal: React.FC<SoundscapeModalProps> = ({ isOpen, onClose, storyIdea }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [soundscape, setSoundscape] = useState<Soundscape | null>(null);

  useEffect(() => {
    if (isOpen && storyIdea) {
      const generate = async () => {
        setIsLoading(true);
        setError(null);
        setSoundscape(null);
        try {
          const result = await generateSoundscape(storyIdea);
          setSoundscape(result);
        } catch (err) {
          const errorMessage = err instanceof Error ? err.message : "Ocorreu um erro desconhecido.";
          setError(`Não foi possível gerar a paisagem sonora. ${errorMessage}`);
        } finally {
          setIsLoading(false);
        }
      };
      generate();
    }
  }, [isOpen, storyIdea]);

  if (!isOpen) return null;

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center h-full p-8 text-center">
          <SoundWaveIcon className="w-12 h-12 text-teal-400 animate-pulse" />
          <p className="mt-4 text-slate-300">Sintonizando as frequências da sua história...</p>
          <p className="text-xs text-slate-500">Escutando os ecos do seu mundo...</p>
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
    if (soundscape) {
      return (
        <div className="p-6 sm:p-8 space-y-6">
          <div className="text-center">
            <h3 className="text-2xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-sky-400" style={{fontFamily: "var(--font-family-display)"}}>{soundscape.title}</h3>
            <p className="mt-2 text-sm text-slate-400 max-w-2xl mx-auto">{soundscape.description}</p>
          </div>
          <div className="bg-slate-900/50 p-4 sm:p-6 rounded-lg border border-slate-700">
              <div className="flex items-center justify-between mb-4">
                 <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-slate-700 rounded-md flex items-center justify-center"><MusicNoteIcon className="w-6 h-6 text-teal-400"/></div>
                    <div>
                        <p className="font-semibold text-slate-200">Partitura Conceitual</p>
                        <p className="text-xs text-slate-500">Isto é uma representação visual.</p>
                    </div>
                 </div>
                 <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-slate-600 rounded-full animate-pulse" style={{animationDelay: '0.1s'}}></div>
                    <div className="w-2 h-2 bg-slate-600 rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></div>
                    <div className="w-2 h-2 bg-slate-600 rounded-full animate-pulse" style={{animationDelay: '0.3s'}}></div>
                 </div>
              </div>
              <ul className="space-y-4">
                {soundscape.elements.map((item, index) => (
                    <li key={index} className="border-t border-slate-700/50 pt-3">
                        <p className="font-semibold text-sky-400">{item.element}</p>
                        <p className="text-sm text-slate-300">{item.detail}</p>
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
          <h2 className="text-xl font-bold text-white">Ecos do Mundo</h2>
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