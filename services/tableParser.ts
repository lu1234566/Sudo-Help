import { ParsedRow } from '../types';

export const parseMarkdownTable = (markdown: string): ParsedRow[] => {
    if (!markdown || !markdown.trim()) return [];
    // Handles tables that may or may not have headers and separator lines
    const rows = markdown.trim().split('\n').filter(row => row.startsWith('|') && !row.includes('---'));
    
    return rows.map(row => {
        // Remove leading/trailing pipes and then split
        const parts = row.slice(1, -1).split('|').map(p => p.trim());
        if (parts.length >= 2) {
            return {
                Campo: parts[0],
                Descrição: parts[1],
            };
        }
        return null;
    }).filter((row): row is ParsedRow => row !== null && row.Campo.toLowerCase() !== 'campo');
};

export const bibleToMarkdown = (bible: Record<string, ParsedRow[]>): string => {
    let markdown = '';
    for (const [sectionTitle, rows] of Object.entries(bible)) {
        markdown += `## ${sectionTitle}\n\n`;
        if (rows && rows.length > 0) {
            markdown += `| Campo | Descrição |\n`;
            markdown += `|---|---|\n`;
            rows.forEach(row => {
                const description = row.Descrição.replace(/\n/g, '<br/>');
                markdown += `| ${row.Campo} | ${description} |\n`;
            });
        } else {
            markdown += `(Seção vazia)\n`;
        }
        markdown += `\n`;
    }
    return markdown.trim();
};
