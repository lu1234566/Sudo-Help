//################################################################################
// --- 1. ENUMS & TYPES ---
//################################################################################

export enum MainCategory {
    StoryBible = 'Story Bible',
    Worldbuilding = 'Worldbuilding',
    Characters = 'Characters',
}

export enum StoryBibleSubCategory {
    Braindump = 'Braindump de Ideias',
    Genre = 'Gênero e Temas',
    Style = 'Estilo e Tom',
    Synopsis = 'Sinopse',
}

export enum WorldbuildingSubCategory {
    Clue = 'Pista ou Objeto Misterioso',
    Culture = 'Cultura',
    Economy = 'Economia',
    Government = 'Governo e Política',
    Item = 'Item Mágico ou Tecnológico',
    KeyEvent = 'Evento Chave',
    Lore = 'Lore e Mitologia',
    MagicSystem = 'Sistema de Magia',
    Organization = 'Organização ou Facção',
    Religion = 'Religião',
    Setting = 'Cenário ou Localização',
    Technology = 'Tecnologia',
}

export enum CharacterSubCategory {
    Protagonist = 'Protagonista',
    Antagonist = 'Antagonista',
    SupportingCharacter = 'Personagem Coadjuvante',
    MinorCharacter = 'Personagem Secundário',
    LoveInterest = 'Interesse Amoroso',
}

export enum NarrativeTone {
    Standard = 'Padrão',
    Poetic = 'Poético',
    Somber = 'Sombrio',
    Epic = 'Épico',
    Mythological = 'Mitológico',
    Cinematic = 'Cinematográfico',
    Journalistic = 'Jornalístico',
    Intimate = 'Intimista',
    Satirical = 'Satírico',
}

export enum PdfTheme {
    Standard = 'Standard',
    Grimoire = 'Grimoire',
    Atlas = 'Atlas',
    FieldJournal = 'FieldJournal',
}

export interface GenerationOptions {
    storyIdea: string;
    mainCategory: MainCategory;
    subCategory: string;
    narrativeTone: NarrativeTone;
}

export interface ParsedRow {
    Campo: string;
    Descrição: string;
}

export interface ConsistencyAlert {
    sectionTitle: string;
    description: string;
}

export interface PromptExample {
    genre: string;
    title: string;
    prompt: string;
    explanation: string;
}

export interface Template extends GenerationOptions {
    id: string;
    name: string;
}

export interface GenerationHistoryEntry {
    id: string;
    timestamp: string;
    type: 'single' | 'full' | 'story';
    options: GenerationOptions;
    content: string | Record<string, ParsedRow[]> | GeneratedStory;
}

export interface ConsistencyReport {
    isConsistent: boolean;
    inconsistencies: {
        description: string;
        conflictingSections: string[];
    }[];
}

export interface CorrectionProposal {
    originalSectionTitle: string;
    correctedSectionTitle: string;
    correctedContent: string;
}

export interface StoryChapter {
    number: number;
    title: string;
    summary: string;
    text: string;
}

export interface GeneratedStory {
    title: string;
    subtitle: string;
    synopsis: string;
    chapterStructure: string;
    chapters: StoryChapter[];
    epilogue: string;
}

export interface Soundscape {
    title: string;
    description: string;
    elements: {
        element: string;
        detail: string;
    }[];
}

export interface StyleConsistencyReport {
    summary: string;
    suggestions: {
        area: string;
        quote: string;
        suggestion: string;
    }[];
}

export interface EmotionalArc {
    arcData: {
        chapter: number;
        score: number;
        label: string;
    }[];
    analysis: string;
    suggestion: string;
}

export type Glossary = Record<string, string>;
