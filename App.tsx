import React, { useState, useEffect, useCallback } from 'react';
import { InputForm } from './components/InputForm';
import { BibleOutputDisplay } from './components/BibleOutputDisplay';
import { LoadingSpinner } from './components/LoadingSpinner';
import {
  GenerationOptions,
  ParsedRow,
  MainCategory,
  NarrativeTone,
  ConsistencyAlert,
  Template,
  GenerationHistoryEntry,
  GeneratedStory
} from './types';
import { generateSingleSection, generateFullBible, checkConsistency, generateStory } from './services/geminiService';
import { parseMarkdownTable, bibleToMarkdown } from './services/tableParser';
import { loadTemplates, saveTemplate, deleteTemplate } from './services/templateService';
import { loadHistory, addHistoryEntry, createHistoryEntry } from './services/historyService';
import { applyTheme, Theme } from './services/themeService';
import { AtmosphereDisplay } from './components/AtmosphereDisplay';
import { SunIcon } from './components/icons/SunIcon';
import { MoonIcon } from './components/icons/MoonIcon';
import { StoryDisplayModal } from './components/StoryDisplayModal';


const App: React.FC = () => {
    const [options, setOptions] = useState<GenerationOptions>({
        storyIdea: '',
        mainCategory: MainCategory.Worldbuilding,
        subCategory: 'Culture',
        narrativeTone: NarrativeTone.Standard,
    });
    const [bible, setBible] = useState<Record<string, ParsedRow[]>>({});
    const [isLoading, setIsLoading] = useState(false);
    const [loadingMessage, setLoadingMessage] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [consistencyAlerts, setConsistencyAlerts] = useState<ConsistencyAlert[]>([]);
    
    // UI State
    const [currentTheme, setCurrentTheme] = useState<Theme>('dark');
    const [story, setStory] = useState<GeneratedStory | null>(null);
    const [isStoryModalOpen, setIsStoryModalOpen] = useState(false);
    const [showGenerationEffect, setShowGenerationEffect] = useState(false);
    
    // Local Storage State
    const [templates, setTemplates] = useState<Template[]>([]);
    const [history, setHistory] = useState<GenerationHistoryEntry[]>([]);

    useEffect(() => {
        setTemplates(loadTemplates());
        setHistory(loadHistory());
        applyTheme('dark', NarrativeTone.Standard);
    }, []);
    
    useEffect(() => {
        applyTheme(currentTheme, options.narrativeTone);
    }, [currentTheme, options.narrativeTone]);

    const triggerGenerationEffect = () => {
        setShowGenerationEffect(true);
        setTimeout(() => setShowGenerationEffect(false), 1500);
    };
    
    const handleGenerate = async (genOptions: GenerationOptions, type: 'single' | 'full' | 'story') => {
        setIsLoading(true);
        setError(null);
        setConsistencyAlerts([]);
        
        try {
            if (type === 'single') {
                setLoadingMessage(`Tecendo ${genOptions.subCategory}...`);
                const markdown = await generateSingleSection(genOptions);
                const parsed = parseMarkdownTable(markdown);
                const newBible = {...bible, [genOptions.subCategory]: parsed};
                setBible(newBible);
                triggerGenerationEffect();
                const entry = createHistoryEntry('single', genOptions, markdown);
                setHistory(addHistoryEntry(entry));
            } else if (type === 'full') {
                 setLoadingMessage('Consultando os anais da sua saga...');
                const fullBible = await generateFullBible(genOptions);
                setBible(fullBible);
                triggerGenerationEffect();
                const entry = createHistoryEntry('full', genOptions, fullBible);
                setHistory(addHistoryEntry(entry));
            } else if (type === 'story') {
                setLoadingMessage('Invocando a musa para a sua trama...');
                const bibleContext = bibleToMarkdown(bible);
                if (!bibleContext.trim() || Object.keys(bible).length === 0) {
                    throw new Error("Gere pelo menos uma seção da Bíblia do Mundo antes de criar uma história.");
                }
                const generatedStory = await generateStory(genOptions, bibleContext);
                setStory(generatedStory);
                setIsStoryModalOpen(true);
                const entry = createHistoryEntry('story', genOptions, generatedStory);
                setHistory(addHistoryEntry(entry));
            }
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : "Ocorreu um erro desconhecido.";
            setError(errorMessage);
        } finally {
            setIsLoading(false);
        }
    };

    const handleUpdateSection = (sectionTitle: string, newContent: ParsedRow[]) => {
        setBible(prev => ({ ...prev, [sectionTitle]: newContent }));
    };
    
    const handleCheckConsistency = async () => {
        if (Object.keys(bible).length === 0) {
            setError("Não há conteúdo para verificar. Gere algumas seções primeiro.");
            return;
        }
        setIsLoading(true);
        setLoadingMessage('Afinando a cosmologia do seu universo...');
        setError(null);
        try {
            const markdown = bibleToMarkdown(bible);
            const report = await checkConsistency(markdown);
            if (!report.isConsistent) {
                const alerts = report.inconsistencies.flatMap(inc => 
                    inc.conflictingSections.map(section => ({
                        sectionTitle: section,
                        description: inc.description
                    }))
                );
                setConsistencyAlerts(alerts);
            } else {
                setConsistencyAlerts([]);
                 // Could show a success toast here
            }
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : "Ocorreu um erro desconhecido.";
            setError(errorMessage);
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleSaveTemplate = (name: string) => {
        setTemplates(saveTemplate(name, options));
    };

    const handleLoadTemplate = (template: Template) => {
        setOptions(template);
    };

    const handleDeleteTemplate = (id: string) => {
        setTemplates(deleteTemplate(id));
    };
    
     const handleRestoreHistory = (entry: GenerationHistoryEntry) => {
        setOptions(entry.options);
        if (typeof entry.content === 'string' && entry.type === 'single') {
            const parsed = parseMarkdownTable(entry.content);
            setBible({ [entry.options.subCategory]: parsed });
        } else if (typeof entry.content === 'object' && !Array.isArray(entry.content)) {
            if ('chapters' in entry.content) { 
                setStory(entry.content as GeneratedStory);
                setIsStoryModalOpen(true);
            } else { 
                setBible(entry.content as Record<string, ParsedRow[]>);
            }
        }
    };

    const toggleTheme = () => {
        setCurrentTheme(prev => prev === 'dark' ? 'light' : 'dark');
    };

    return (
        <>
            <AtmosphereDisplay tone={options.narrativeTone} />
            <div className="relative min-h-screen font-body bg-[var(--bg-color)] text-[var(--text-color)]">
                {isLoading && <LoadingSpinner message={loadingMessage} />}
                 <button onClick={toggleTheme} className="absolute top-4 right-4 z-20 p-2 rounded-full bg-[var(--surface-color)] text-[var(--text-secondary-color)] hover:text-[var(--text-color)] transition-colors">
                    {currentTheme === 'dark' ? <SunIcon className="w-5 h-5" /> : <MoonIcon className="w-5 h-5" />}
                </button>
                <main className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-4 md:p-8 max-w-screen-2xl mx-auto">
                    <div className="lg:col-span-1 lg:max-h-[calc(100vh-4rem)] lg:overflow-y-auto lg:pr-4">
                        <InputForm
                            options={options}
                            setOptions={setOptions}
                            onGenerate={handleGenerate}
                            isLoading={isLoading}
                            templates={templates}
                            onSaveTemplate={handleSaveTemplate}
                            onLoadTemplate={handleLoadTemplate}
                            onDeleteTemplate={handleDeleteTemplate}
                            history={history}
                            onRestoreHistory={handleRestoreHistory}
                            bible={bible}
                            onCheckConsistency={handleCheckConsistency}
                        />
                    </div>
                    <div className="lg:col-span-1 lg:max-h-[calc(100vh-4rem)] lg:overflow-y-auto lg:pl-4">
                        {error && <div className="p-4 mb-4 text-sm text-red-200 bg-red-800/50 rounded-lg" role="alert" onClick={() => setError(null)}>{error}</div>}
                        <BibleOutputDisplay
                            bible={bible}
                            onUpdateSection={handleUpdateSection}
                            consistencyAlerts={consistencyAlerts}
                            showGenerationEffect={showGenerationEffect}
                        />
                    </div>
                </main>
            </div>
            <StoryDisplayModal
                isOpen={isStoryModalOpen}
                onClose={() => setIsStoryModalOpen(false)}
                story={story}
            />
        </>
    );
};

export default App;