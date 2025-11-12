import React from 'react';
import { GeneratedStory, PdfTheme } from '../types';
import { exportStoryAsPdf } from '../services/exportService';

interface StoryDisplayModalProps {
  isOpen: boolean;
  onClose: () => void;
  story: GeneratedStory | null;
}

export const StoryDisplayModal: React.FC<StoryDisplayModalProps> = ({ isOpen, onClose, story }) => {
  if (!isOpen || !story) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm" aria-hidden="true"></div>
        <div 
            className="relative w-full max-w-4xl transform rounded-xl bg-slate-800 text-left shadow-2xl ring-1 ring-white/10 flex flex-col"
            style={{ height: '90vh' }}
            onClick={e => e.stopPropagation()}
        >
            <div className="p-6 border-b border-slate-700 flex-shrink-0 flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold text-white font-display">{story.title}</h2>
                    {story.subtitle && <p className="text-sm text-slate-400 mt-1 italic">{story.subtitle}</p>}
                </div>
                {/* Simplified export just for PDF for now */}
                <button onClick={() => exportStoryAsPdf(story, PdfTheme.Standard)} className="px-4 py-2 text-sm font-medium rounded-md bg-indigo-600 text-white hover:bg-indigo-500">
                    Exportar PDF
                </button>
            </div>

            <div className="flex-grow p-6 overflow-y-auto prose prose-invert prose-slate max-w-none">
                <h2>Sinopse</h2>
                <p>{story.synopsis}</p>

                {story.chapters.map(chapter => (
                    <div key={chapter.number}>
                        <h3>Capítulo {chapter.number} - {chapter.title}</h3>
                        <p><em>{chapter.summary}</em></p>
                        <p style={{ whiteSpace: 'pre-wrap' }}>{chapter.text}</p>
                    </div>
                ))}
                
                {story.epilogue && (
                    <div>
                        <h3>Epílogo</h3>
                        <p style={{ whiteSpace: 'pre-wrap' }}>{story.epilogue}</p>
                    </div>
                )}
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
