import { GeneratedStory, StoryChapter } from '../types';

export const parseStoryMarkdown = (markdown: string): GeneratedStory => {
    const story: GeneratedStory = {
        title: '',
        subtitle: '',
        synopsis: '',
        chapterStructure: '',
        chapters: [],
        epilogue: '',
    };

    const lines = markdown.split('\n');
    let currentSection: 'synopsis' | 'structure' | 'chapters' | 'epilogue' | null = null;
    let currentChapter: StoryChapter | null = null;

    for (const line of lines) {
        const trimmedLine = line.trim();
        if (!story.title && trimmedLine.startsWith('# ')) {
            story.title = trimmedLine.substring(2).trim();
        } else if (!story.subtitle && trimmedLine.startsWith('*(') && trimmedLine.endsWith(')*')) {
            story.subtitle = trimmedLine.substring(2, trimmedLine.length - 2).trim();
        } else if (trimmedLine.startsWith('## Sinopse')) {
            currentSection = 'synopsis';
        } else if (trimmedLine.startsWith('## Estrutura de Capítulos')) {
            currentSection = 'structure';
        } else if (trimmedLine.startsWith('## Capítulos')) {
            currentSection = 'chapters';
        } else if (trimmedLine.startsWith('## Epílogo')) {
            currentSection = 'epilogue';
            if (currentChapter) {
                currentChapter.text = currentChapter.text.trim();
                story.chapters.push(currentChapter);
                currentChapter = null;
            }
        } else if (trimmedLine.startsWith('### Capítulo')) {
            currentSection = 'chapters';
            if (currentChapter) {
                currentChapter.text = currentChapter.text.trim();
                story.chapters.push(currentChapter);
            }
            const match = trimmedLine.match(/### Capítulo (\d+)\s*—\s*(.*)/);
            if (match) {
                currentChapter = {
                    number: parseInt(match[1], 10),
                    title: match[2].trim(),
                    summary: '',
                    text: '',
                };
            }
        } else if (trimmedLine.startsWith('**Resumo:**')) {
            if (currentChapter) {
                currentChapter.summary = trimmedLine.substring(11).trim();
            }
        } else if(trimmedLine.length > 0) {
            switch (currentSection) {
                case 'synopsis':
                    story.synopsis += line + '\n';
                    break;
                case 'structure':
                    story.chapterStructure += line + '\n';
                    break;
                case 'epilogue':
                    story.epilogue += line + '\n';
                    break;
                case 'chapters':
                    if (currentChapter) {
                        currentChapter.text += line + '\n';
                    }
                    break;
            }
        }
    }

    if (currentChapter) {
        currentChapter.text = currentChapter.text.trim();
        story.chapters.push(currentChapter);
    }

    story.synopsis = story.synopsis.trim();
    story.chapterStructure = story.chapterStructure.trim();
    story.epilogue = story.epilogue.trim();

    return story;
};

export const storyToMarkdown = (story: GeneratedStory): string => {
    let markdown = `# ${story.title}\n`;
    if (story.subtitle) {
        markdown += `*(${story.subtitle})*\n\n`;
    }
    markdown += `## Sinopse\n${story.synopsis}\n\n`;
    
    if (story.chapters.length > 0) {
        markdown += `## Capítulos\n`;
        story.chapters.forEach(chapter => {
            markdown += `### Capítulo ${chapter.number} — ${chapter.title}\n`;
            markdown += `**Resumo:** ${chapter.summary}\n\n`;
            markdown += `${chapter.text}\n\n`;
        });
    }

    if (story.epilogue) {
        markdown += `## Epílogo\n${story.epilogue}\n`;
    }

    return markdown;
};