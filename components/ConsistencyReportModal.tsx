import React, { useState, useEffect } from 'react';
import { checkConsistency, proposeCorrection } from '../services/geminiService';
import { ConsistencyReport, CorrectionProposal } from '../types';

interface ConsistencyReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  bibleMarkdown: string;
  onApplyCorrection: (title: string, content: string) => void;
}

export const ConsistencyReportModal: React.FC<ConsistencyReportModalProps> = ({ isOpen, onClose, bibleMarkdown, onApplyCorrection }) => {
  const [report, setReport] = useState<ConsistencyReport | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  useEffect(() => {
    if (isOpen) {
      setIsLoading(true);
      setError(null);
      setReport(null);
      checkConsistency(bibleMarkdown)
        .then(setReport)
        .catch(err => setError("Falha ao verificar a consistência."))
        .finally(() => setIsLoading(false));
    }
  }, [isOpen, bibleMarkdown]);

  const handleApply = (proposal: CorrectionProposal) => {
    onApplyCorrection(proposal.correctedSectionTitle, proposal.correctedContent);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm" aria-hidden="true"></div>
        <div className="relative w-full max-w-2xl transform rounded-xl bg-slate-800 text-left shadow-2xl ring-1 ring-white/10" onClick={e => e.stopPropagation()}>
            <div className="p-6">
                <h2 className="text-xl font-bold text-white">Relatório de Consistência</h2>
                <div className="mt-4">
                    {isLoading && <p>Analisando...</p>}
                    {error && <p className="text-red-400">{error}</p>}
                    {report && (
                        <div>
                            {report.isConsistent ? (
                                <p className="text-green-400">Nenhuma inconsistência encontrada!</p>
                            ) : (
                                <ul className="space-y-2">
                                    {report.inconsistencies.map((inc, i) => (
                                        <li key={i} className="p-2 bg-slate-700/50 rounded-md">
                                            <p>{inc.description}</p>
                                            <p className="text-xs text-slate-400">Seções: {inc.conflictingSections.join(', ')}</p>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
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
