import React from 'react';
import { GenerationHistoryEntry } from '../types';

export const HistoryModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  history: GenerationHistoryEntry[];
  onRestore: (entry: GenerationHistoryEntry) => void;
}> = ({ isOpen, onClose, history, onRestore }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm" aria-hidden="true"></div>
        <div className="relative w-full max-w-2xl transform rounded-xl bg-slate-800 text-left shadow-2xl ring-1 ring-white/10" onClick={e => e.stopPropagation()}>
            <div className="p-6">
                <h2 className="text-xl font-bold text-white">Histórico</h2>
                <div className="mt-4 max-h-96 overflow-y-auto">
                    {history.length === 0 ? (
                        <p className="text-slate-400">Nenhum histórico encontrado.</p>
                    ) : (
                        <ul className="space-y-2">
                            {history.map(entry => (
                                <li key={entry.id} className="p-2 bg-slate-700/50 rounded-md flex justify-between items-center">
                                    <div>
                                        <p className="font-semibold">{entry.options.subCategory || 'Bíblia Completa'}</p>
                                        <p className="text-xs text-slate-400">{new Date(entry.timestamp).toLocaleString()}</p>
                                    </div>
                                    <button onClick={() => onRestore(entry)} className="px-3 py-1 text-xs font-medium rounded-md bg-indigo-600 text-white hover:bg-indigo-500">
                                        Restaurar
                                    </button>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>
            <div className="bg-slate-800/50 px-6 py-4 rounded-b-xl flex justify-end">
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
