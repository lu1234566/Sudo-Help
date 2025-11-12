import { GenerationHistoryEntry, GenerationOptions, ParsedRow, GeneratedStory } from '../types';

const HISTORY_KEY = 'creative-assistant-history';

export const loadHistory = (): GenerationHistoryEntry[] => {
    try {
        const storedHistory = localStorage.getItem(HISTORY_KEY);
        return storedHistory ? JSON.parse(storedHistory) : [];
    } catch (error) {
        console.error("Failed to load history:", error);
        return [];
    }
};

export const createHistoryEntry = (
    type: 'single' | 'full' | 'story',
    options: GenerationOptions,
    content: string | Record<string, ParsedRow[]> | GeneratedStory
): GenerationHistoryEntry => {
    return {
        id: `hist_${Date.now()}`,
        timestamp: new Date().toISOString(),
        type,
        options,
        content,
    };
};

export const addHistoryEntry = (entry: GenerationHistoryEntry): GenerationHistoryEntry[] => {
    const history = loadHistory();
    const updatedHistory = [entry, ...history].slice(0, 50); // Keep last 50 entries
    try {
        localStorage.setItem(HISTORY_KEY, JSON.stringify(updatedHistory));
    } catch (error) {
        console.error("Failed to save history:", error);
    }
    return updatedHistory;
};
