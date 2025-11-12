import React, { useState, useMemo, ChangeEvent, useRef, useEffect } from 'react';
import { GenerationOptions, MainCategory, NarrativeTone, Template, GenerationHistoryEntry, ParsedRow } from '../types';
import { CATEGORY_OPTIONS, SUB_CATEGORY_OPTIONS, TONE_PRESETS } from '../constants';
import { SparklesIcon } from './icons/SparklesIcon';
import { BookOpenIcon } from './icons/BookOpenIcon';
import { QuillIcon } from './icons/QuillIcon';
import { PuzzleIcon } from './icons/PuzzleIcon';
import { BookmarkIcon } from './icons/BookmarkIcon';
import { HistoryIcon } from './icons/HistoryIcon';
import { ShieldCheckIcon } from './icons/ShieldCheckIcon';
import { ImageIcon } from './icons/ImageIcon';
import { SoundWaveIcon } from './icons/SoundWaveIcon';
import { TuneIcon } from './icons/TuneIcon';
import { GlossaryIcon } from './icons/GlossaryIcon';
import { BranchIcon } from './icons/BranchIcon';
import { DialogueIcon } from './icons/DialogueIcon';
import { PromptBuilderModal } from './PromptBuilderModal';
import { TemplateManagerModal } from './TemplateManagerModal';
import { HistoryModal } from './HistoryModal';
import { ImageInspirationModal } from './ImageInspirationModal';
import { SoundscapeModal } from './SoundscapeModal';
import { StyleTunerModal } from './StyleTunerModal';
import { GlossaryModal } from './GlossaryModal';
import { SubplotGeneratorModal } from './SubplotGeneratorModal';
import { DialogueGeneratorModal } from './DialogueGeneratorModal';
import { LightbulbIcon } from './icons/LightbulbIcon';

type ModalState = 'none' | 'prompt_builder' | 'templates' | 'history' | 'image' | 'soundscape' | 'style_tuner' | 'glossary' | 'subplot' | 'dialogue';

interface InputFormProps {
    options: GenerationOptions;
    setOptions: React.Dispatch<React.SetStateAction<GenerationOptions>>;
    onGenerate: (options: GenerationOptions, type: 'single' | 'full' | 'story') => void;
    isLoading: boolean;
    templates: Template[];
    onSaveTemplate: (name: string) => void;
    onLoadTemplate: (template: Template) => void;
    onDeleteTemplate: (id: string) => void;
    history: GenerationHistoryEntry[];
    onRestoreHistory: (entry: GenerationHistoryEntry) => void;
    bible: Record<string, ParsedRow[]>;
    onCheckConsistency: () => void;
}

export const InputForm: React.FC<InputFormProps> = ({
    options,
    setOptions,
    onGenerate,
    isLoading,
    templates,
    onSaveTemplate,
    onLoadTemplate,
    onDeleteTemplate,
    history,
    onRestoreHistory,
    bible,
    onCheckConsistency,
}) => {
    const [modal, setModal] = useState<ModalState>('none');
    const [isTextareaFocused, setIsTextareaFocused] = useState(false);

    const subCategoryOptions = useMemo(() => {
        return SUB_CATEGORY_OPTIONS[options.mainCategory] || [];
    }, [options.mainCategory]);

    const handleOptionChange = (field: keyof GenerationOptions, value: string) => {
        setOptions(prev => ({ ...prev, [field]: value }));
    };

    const handleMainCategoryChange = (e: ChangeEvent<HTMLSelectElement>) => {
        const newMainCategory = e.target.value as MainCategory;
        const newSubCategory = SUB_CATEGORY_OPTIONS[newMainCategory][0];
        setOptions(prev => ({
            ...prev,
            mainCategory: newMainCategory,
            subCategory: newSubCategory,
        }));
    };
    
    const characters = useMemo(() => {
        const characterSections = Object.keys(bible).filter(key => 
            Object.values(MainCategory)[2] === 'Characters' // Not ideal, but works
        );
        const names: string[] = [];
        characterSections.forEach(sectionKey => {
            const nameField = bible[sectionKey]?.find(field => field.Campo === 'Name');
            if (nameField) names.push(nameField.Descrição);
        });
        return [...new Set(names)];
    }, [bible]);

    const hasBibleContent = Object.keys(bible).length > 0;
    
    return (
        <>
            <div className="space-y-8 p-1">
                <header>
                    <h1 className="text-3xl font-bold font-display text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
                        O Oráculo Criativo
                    </h1>
                    <p className="mt-2 text-slate-400">Sussurre sua ideia ao éter. Colha uma saga.</p>
                </header>
                
                <section className="space-y-3">
                    <label htmlFor="story-idea" className="block text-sm font-medium text-slate-300">O Coração da Sua História</label>
                    <div className="relative">
                        <textarea
                            id="story-idea"
                            rows={5}
                            value={options.storyIdea}
                            onChange={(e) => handleOptionChange('storyIdea', e.target.value)}
                            onFocus={() => setIsTextareaFocused(true)}
                            onBlur={() => setIsTextareaFocused(false)}
                            placeholder="Ex: Num reino onde canções de ninar forjam a realidade, um bardo silenciado busca a melodia perdida que pode salvar seu povo do esquecimento..."
                            className="w-full rounded-md border-0 bg-slate-800/50 py-2 px-3 text-slate-200 ring-1 ring-inset ring-slate-700 focus:ring-2 focus:ring-inset focus:ring-indigo-500 transition"
                        />
                        <button onClick={() => setModal('prompt_builder')} className="absolute bottom-2 right-2 flex items-center gap-1 text-xs text-slate-400 hover:text-indigo-400 transition">
                            <LightbulbIcon className="w-4 h-4" /> Inspiração
                        </button>
                    </div>
                </section>

                <section className="space-y-4">
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="main-category" className="block text-sm font-medium text-slate-300">Domínio da Criação</label>
                            <select id="main-category" value={options.mainCategory} onChange={handleMainCategoryChange} className="mt-1 block w-full rounded-md border-0 bg-slate-800/50 py-2 pl-3 pr-10 text-slate-200 ring-1 ring-inset ring-slate-700 focus:ring-2 focus:ring-indigo-500">
                                {CATEGORY_OPTIONS.map(cat => <option key={cat}>{cat}</option>)}
                            </select>
                        </div>
                        <div>
                            <label htmlFor="sub-category" className="block text-sm font-medium text-slate-300">Foco do Fragmento</label>
                            <select id="sub-category" value={options.subCategory} onChange={(e) => handleOptionChange('subCategory', e.target.value)} className="mt-1 block w-full rounded-md border-0 bg-slate-800/50 py-2 pl-3 pr-10 text-slate-200 ring-1 ring-inset ring-slate-700 focus:ring-2 focus:ring-indigo-500">
                                {subCategoryOptions.map(sub => <option key={sub}>{sub}</option>)}
                            </select>
                        </div>
                    </div>
                    <div>
                        <label htmlFor="narrative-tone" className="block text-sm font-medium text-slate-300">Voz Narrativa</label>
                        <select id="narrative-tone" value={options.narrativeTone} onChange={(e) => handleOptionChange('narrativeTone', e.target.value as NarrativeTone)} className="mt-1 block w-full rounded-md border-0 bg-slate-800/50 py-2 pl-3 pr-10 text-slate-200 ring-1 ring-inset ring-slate-700 focus:ring-2 focus:ring-indigo-500">
                            {TONE_PRESETS.map(tone => <option key={tone.value} value={tone.value}>{tone.name}</option>)}
                        </select>
                        <p className="mt-1 text-xs text-slate-500">{TONE_PRESETS.find(t => t.value === options.narrativeTone)?.description}</p>
                    </div>
                </section>
                
                <section className="space-y-3">
                     <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                         <button 
                            onClick={() => onGenerate(options, 'single')} 
                            disabled={isLoading || !options.storyIdea} 
                            className={`flex items-center justify-center w-full px-4 py-2 text-sm font-semibold rounded-md bg-indigo-600 text-white shadow-sm hover:bg-indigo-500 disabled:bg-slate-700 disabled:text-slate-400 disabled:cursor-not-allowed transition ${isTextareaFocused && !isLoading ? 'animate-pulse-glow' : ''}`}>
                            <SparklesIcon className="w-5 h-5 mr-2" /> Forjar Fragmento
                        </button>
                        <button onClick={() => onGenerate(options, 'full')} disabled={isLoading || !options.storyIdea} className="flex items-center justify-center w-full px-4 py-2 text-sm font-semibold rounded-md bg-slate-700 text-slate-200 hover:bg-slate-600 disabled:bg-slate-700 disabled:text-slate-400 disabled:cursor-not-allowed transition">
                            <BookOpenIcon className="w-5 h-5 mr-2" /> Forjar o Tomo
                        </button>
                         <button onClick={() => onGenerate(options, 'story')} disabled={isLoading || !options.storyIdea || !hasBibleContent} className="flex items-center justify-center w-full px-4 py-2 text-sm font-semibold rounded-md bg-emerald-600 text-white hover:bg-emerald-500 disabled:bg-slate-700 disabled:text-slate-400 disabled:cursor-not-allowed transition">
                            <QuillIcon className="w-5 h-5 mr-2" /> Tecer a Trama
                        </button>
                    </div>
                </section>
                
                <section>
                    <h3 className="text-lg font-semibold text-slate-300 mb-3">Arsenal Criativo</h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                        <button onClick={() => setModal('templates')} className="tool-button"><BookmarkIcon className="w-5 h-5 mr-2" />Templates</button>
                        <button onClick={() => setModal('history')} className="tool-button"><HistoryIcon className="w-5 h-5 mr-2" />Memórias</button>
                        <button onClick={onCheckConsistency} disabled={isLoading || !hasBibleContent} className="tool-button"><ShieldCheckIcon className="w-5 h-5 mr-2" />Harmonia</button>
                        <button onClick={() => setModal('image')} disabled={!hasBibleContent} className="tool-button"><ImageIcon className="w-5 h-5 mr-2" />Vislumbre</button>
                        <button onClick={() => setModal('soundscape')} disabled={!options.storyIdea} className="tool-button"><SoundWaveIcon className="w-5 h-5 mr-2" />Ecos do Mundo</button>
                        <button onClick={() => setModal('style_tuner')} disabled={!hasBibleContent} className="tool-button"><TuneIcon className="w-5 h-5 mr-2" />Sintonia da Voz</button>
                        <button onClick={() => setModal('glossary')} disabled={!hasBibleContent} className="tool-button"><GlossaryIcon className="w-5 h-5 mr-2" />Léxico Secreto</button>
                        <button onClick={() => setModal('subplot')} disabled={!hasBibleContent} className="tool-button"><BranchIcon className="w-5 h-5 mr-2" />Fios do Destino</button>
                        <button onClick={() => setModal('dialogue')} disabled={!hasBibleContent} className="tool-button"><DialogueIcon className="w-5 h-5 mr-2" />Vozes</button>
                    </div>
                </section>
            </div>

            <style jsx>{`
                .tool-button {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 0.5rem 0.75rem;
                    font-size: 0.875rem;
                    font-weight: 500;
                    border-radius: 0.375rem;
                    background-color: #334155; /* slate-700 */
                    color: #e2e8f0; /* slate-200 */
                    transition: background-color 0.2s;
                }
                .tool-button:hover {
                    background-color: #475569; /* slate-600 */
                }
                .tool-button:disabled {
                    background-color: #1e293b; /* slate-800 */
                    color: #475569; /* slate-600 */
                    cursor: not-allowed;
                }
                @keyframes pulse-glow {
                    0%, 100% { box-shadow: 0 0 8px rgba(99, 102, 241, 0.4); }
                    50% { box-shadow: 0 0 16px rgba(99, 102, 241, 0.7); }
                }
                .animate-pulse-glow {
                    animation: pulse-glow 2.5s infinite ease-in-out;
                }
            `}</style>

            <PromptBuilderModal isOpen={modal === 'prompt_builder'} onClose={() => setModal('none')} onSelectPrompt={(p) => { handleOptionChange('storyIdea', p); setModal('none'); }} />
            <TemplateManagerModal isOpen={modal === 'templates'} onClose={() => setModal('none')} templates={templates} onSave={onSaveTemplate} onLoad={(t) => { onLoadTemplate(t); setModal('none'); }} onDelete={onDeleteTemplate} />
            <HistoryModal isOpen={modal === 'history'} onClose={() => setModal('none')} history={history} onRestore={(e) => { onRestoreHistory(e); setModal('none'); }} />
            <ImageInspirationModal isOpen={modal === 'image'} onClose={() => setModal('none')} content={Object.values(bible).filter(Array.isArray).map(section => section.map(row => row.Descrição).join('\n')).join('\n\n')} />
            <SoundscapeModal isOpen={modal === 'soundscape'} onClose={() => setModal('none')} storyIdea={options.storyIdea} />
            <StyleTunerModal isOpen={modal === 'style_tuner'} onClose={() => setModal('none')} bible={bible} narrativeTone={options.narrativeTone} />
            <GlossaryModal isOpen={modal === 'glossary'} onClose={() => setModal('none')} bible={bible} />
            <SubplotGeneratorModal isOpen={modal === 'subplot'} onClose={() => setModal('none')} storyIdea={options.storyIdea} />
            <DialogueGeneratorModal isOpen={modal === 'dialogue'} onClose={() => setModal('none')} />

        </>
    );
};