import { Template, GenerationOptions } from '../types';

const TEMPLATES_KEY = 'creative-assistant-templates';

export const loadTemplates = (): Template[] => {
    try {
        const storedTemplates = localStorage.getItem(TEMPLATES_KEY);
        return storedTemplates ? JSON.parse(storedTemplates) : [];
    } catch (error) {
        console.error("Failed to load templates:", error);
        return [];
    }
};

export const saveTemplate = (name: string, options: GenerationOptions): Template[] => {
    const templates = loadTemplates();
    const newTemplate: Template = {
        id: `tpl_${Date.now()}`,
        name,
        ...options
    };
    const updatedTemplates = [...templates, newTemplate];
    try {
        localStorage.setItem(TEMPLATES_KEY, JSON.stringify(updatedTemplates));
    } catch (error) {
        console.error("Failed to save templates:", error);
    }
    return updatedTemplates;
};

export const deleteTemplate = (id: string): Template[] => {
    const templates = loadTemplates();
    const updatedTemplates = templates.filter(t => t.id !== id);
    try {
        localStorage.setItem(TEMPLATES_KEY, JSON.stringify(updatedTemplates));
    } catch (error) {
        console.error("Failed to delete template:", error);
    }
    return updatedTemplates;
};
