import React, { useState } from 'react';
import { Template } from '../types';

export const TemplateManagerModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  templates: Template[];
  onSave: (name: string) => void;
  onLoad: (template: Template) => void;
  onDelete: (id: string) => void;
}> = ({ isOpen, onClose, templates, onSave, onLoad, onDelete }) => {
  const [templateName, setTemplateName] = useState('');

  if (!isOpen) return null;

  const handleSave = () => {
    if (templateName.trim()) {
      onSave(templateName);
      setTemplateName('');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm" aria-hidden="true"></div>
        <div className="relative w-full max-w-2xl transform rounded-xl bg-slate-800 text-left shadow-2xl ring-1 ring-white/10" onClick={e => e.stopPropagation()}>
            <div className="p-6">
                <h2 className="text-xl font-bold text-white">Gerenciador de Templates</h2>
                <div className="mt-4">
                    <div className="flex gap-2">
                        <input
                            type="text"
                            value={templateName}
                            onChange={(e) => setTemplateName(e.target.value)}
                            placeholder="Nome do novo template"
                            className="flex-grow rounded-md border-0 bg-slate-700 py-2 px-3 text-slate-200 ring-1 ring-inset ring-slate-600 focus:ring-2 focus:ring-indigo-500"
                        />
                        <button onClick={handleSave} className="px-4 py-2 text-sm font-medium rounded-md bg-indigo-600 text-white hover:bg-indigo-500">
                            Salvar
                        </button>
                    </div>
                </div>
                <div className="mt-4 max-h-80 overflow-y-auto">
                    {templates.length === 0 ? (
                        <p className="text-slate-400">Nenhum template salvo.</p>
                    ) : (
                        <ul className="space-y-2">
                            {templates.map(template => (
                                <li key={template.id} className="p-2 bg-slate-700/50 rounded-md flex justify-between items-center">
                                    <span>{template.name}</span>
                                    <div className="flex gap-2">
                                        <button onClick={() => onLoad(template)} className="px-3 py-1 text-xs font-medium rounded-md bg-sky-600 text-white hover:bg-sky-500">
                                            Carregar
                                        </button>
                                        <button onClick={() => onDelete(template.id)} className="px-3 py-1 text-xs font-medium rounded-md bg-red-800 text-white hover:bg-red-700">
                                            Excluir
                                        </button>
                                    </div>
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
