import React, { useState, useEffect } from 'react';
import { generateImageForInspiration } from '../services/geminiService';
import { SparklesIcon } from './icons/SparklesIcon';
import { DownloadIcon } from './icons/DownloadIcon';
import { ClipboardIcon } from './icons/ClipboardIcon';

interface ImageInspirationModalProps {
  isOpen: boolean;
  onClose: () => void;
  content: string;
}

export const ImageInspirationModal: React.FC<ImageInspirationModalProps> = ({ isOpen, onClose, content }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [promptUsed, setPromptUsed] = useState<string>('');
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    if (isOpen && content) {
      const generate = async () => {
        setIsLoading(true);
        setError(null);
        setImageUrl(null);
        setPromptUsed('');
        try {
          const result = await generateImageForInspiration(content);
          setImageUrl(`data:image/jpeg;base64,${result.imageBase64}`);
          setPromptUsed(result.prompt);
        } catch (err) {
          console.error(err);
          const errorMessage = err instanceof Error ? err.message : "Ocorreu um erro desconhecido.";
          setError(`Não foi possível gerar a imagem. ${errorMessage}`);
        } finally {
          setIsLoading(false);
        }
      };
      generate();
    }
  }, [isOpen, content]);
  
  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(promptUsed);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };
  
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" aria-labelledby="modal-title" role="dialog" aria-modal="true">
      <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm animate-fade-in" style={{ animationDuration: '0.3s' }} aria-hidden="true" onClick={onClose}></div>

      <div className="relative w-full max-w-3xl transform rounded-xl bg-slate-800 text-left shadow-2xl ring-1 ring-white/10 transition-all flex flex-col animate-fade-in-scale-up" style={{ maxHeight: '90vh' }}>
        <div className="p-6 border-b border-slate-700">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-300" id="modal-title">
                Vislumbre do Mundo
              </h2>
              <p className="text-sm text-slate-400 mt-1">Uma imagem conceitual forjada a partir da sua criação.</p>
            </div>
            <button type="button" onClick={onClose} className="p-1 text-slate-400 rounded-full hover:bg-slate-700 hover:text-white transition">
              <span className="sr-only">Fechar</span>
              <svg xmlns="http://www.w.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <div className="p-6 overflow-y-auto">
          {isLoading && (
            <div className="flex flex-col items-center justify-center text-center h-96">
                <SparklesIcon className="w-12 h-12 text-teal-400 animate-pulse" />
                <p className="mt-4 text-slate-300">Condensando a visão em luz...</p>
                <p className="text-xs text-slate-500">Este processo pode levar até um minuto.</p>
            </div>
          )}
          {error && (
             <div className="flex items-center justify-center text-center h-96 bg-red-900/20 rounded-lg p-4">
                <p className="text-red-300">{error}</p>
            </div>
          )}
          {imageUrl && (
            <div className="space-y-4">
              <div className="bg-black rounded-lg overflow-hidden">
                <img src={imageUrl} alt="Inspiração visual gerada por IA" className="w-full h-auto object-contain" />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Feitiço de Geração</label>
                <div className="mt-2 flex items-center gap-2">
                    <p className="flex-1 text-sm bg-slate-900/70 p-3 rounded-md text-slate-300 font-mono text-xs">
                        {promptUsed}
                    </p>
                    <button
                        onClick={handleCopyPrompt}
                        className="flex-shrink-0 flex items-center px-3 py-1.5 text-xs font-medium rounded-md bg-indigo-600 text-white hover:bg-indigo-500 transition-all disabled:bg-slate-600"
                        disabled={isCopied}
                    >
                        <ClipboardIcon className="w-4 h-4 mr-1.5" />
                        {isCopied ? 'Copiado!' : 'Copiar'}
                    </button>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="bg-slate-800/50 px-6 py-4 rounded-b-xl flex justify-end gap-3 border-t border-slate-700">
            {imageUrl && (
                <a
                    href={imageUrl}
                    download="vislumbre-do-mundo.jpg"
                    className="flex items-center px-4 py-2 text-sm font-medium rounded-md bg-sky-600 text-white hover:bg-sky-500 transition-all"
                >
                    <DownloadIcon className="w-4 h-4 mr-2" />
                    Baixar Imagem
                </a>
            )}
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