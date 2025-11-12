import { MainCategory, StoryBibleSubCategory, WorldbuildingSubCategory, CharacterSubCategory, NarrativeTone } from './types';

//################################################################################
// --- 2. CONSTANTS & MOCKS ---
//################################################################################

export const CATEGORY_OPTIONS = [
    MainCategory.StoryBible,
    MainCategory.Worldbuilding,
    MainCategory.Characters,
];

export const TONE_PRESETS = [
    {
      name: 'Padrão',
      value: NarrativeTone.Standard,
      description: 'Claro e direto. Foco na descrição objetiva dos fatos e da lore.'
    },
    {
      name: 'Poético',
      value: NarrativeTone.Poetic,
      description: 'Linguagem lírica e metafórica. Ritmo cadenciado, focado em imagens e sensações.'
    },
    {
      name: 'Sombrio',
      value: NarrativeTone.Somber,
      description: 'Atmosfera pesada e introspectiva. Vocabulário denso, evocando melancolia e tensão.'
    },
    {
      name: 'Épico',
      value: NarrativeTone.Epic,
      description: 'Grandioso e heróico. Descreve eventos e personagens de forma monumental e inspiradora.'
    },
    {
      name: 'Mitológico',
      value: NarrativeTone.Mythological,
      description: 'Arquetípico e simbólico. Narra como uma lenda antiga, com tom profético e atemporal.'
    },
    {
      name: 'Cinematográfico',
      value: NarrativeTone.Cinematic,
      description: 'Visual e dinâmico. Foco em ações, cenários e ângulos de câmera, como um roteiro.'
    },
    {
      name: 'Jornalístico',
      value: NarrativeTone.Journalistic,
      description: 'Impessoal e factual. Apresenta informações como uma reportagem ou um documento oficial.'
    },
    {
      name: 'Intimista',
      value: NarrativeTone.Intimate,
      description: 'Pessoal e reflexivo. Explora os pensamentos e sentimentos internos dos personagens.'
    },
    {
      name: 'Satírico',
      value: NarrativeTone.Satirical,
      description: 'Irônico e crítico. Usa humor, exagero ou ridículo para expor e criticar vícios ou tolices.'
    }
];

export const SUB_CATEGORY_OPTIONS: Record<MainCategory, string[]> = {
    [MainCategory.StoryBible]: Object.values(StoryBibleSubCategory),
    [MainCategory.Worldbuilding]: Object.values(WorldbuildingSubCategory),
    [MainCategory.Characters]: Object.values(CharacterSubCategory),
};

export const FIELDS_MAP: { [key: string]: string[] } = {
    // Story Bible
    [StoryBibleSubCategory.Braindump]: ['Braindump'],
    [StoryBibleSubCategory.Genre]: ['Genre'],
    [StoryBibleSubCategory.Style]: ['Style'],
    [StoryBibleSubCategory.Synopsis]: ['Synopsis'],

    // Worldbuilding
    [WorldbuildingSubCategory.Clue]: ['Name', 'Other Names', 'Sensory Description', 'Implications'],
    [WorldbuildingSubCategory.Culture]: ['Name', 'Other Names', 'Traditions and Customs', 'Language and dialects', 'Arts and Entertainment'],
    [WorldbuildingSubCategory.Economy]: ['Name', 'Other Names', 'Currency used', 'Key Industries', 'Trade Systems'],
    [WorldbuildingSubCategory.Government]: ['Name', 'Other Names', 'Type of Government', 'Laws and enforcement', 'Relationship with the governed'],
    [WorldbuildingSubCategory.Item]: ['Name', 'Other Names', 'Physical Description', 'Who owns this item'],
    [WorldbuildingSubCategory.KeyEvent]: ['Name', 'Other Names', 'When it happened', 'What happened', 'Implications'],
    [WorldbuildingSubCategory.Lore]: ['Name', 'Other Names', 'Description'],
    [WorldbuildingSubCategory.MagicSystem]: ['Name', 'Other Names', 'Source of Magic', 'Who can use Magic', 'Schools or Types of Magic'],
    [WorldbuildingSubCategory.Organization]: ['Name', 'Other Names', 'Goals', 'History', 'Headquarters'],
    [WorldbuildingSubCategory.Religion]: ['Name', 'Other Names', 'Deities or spiritual beliefs', 'Practices and Rituals', 'Influence on Culture'],
    [WorldbuildingSubCategory.Setting]: ['Name', 'Other Names', 'Sensory Description', 'Location'],
    [WorldbuildingSubCategory.Technology]: ['Name', 'Other Names', 'Description', 'History of Technology', 'Effect on Society'],

    // Characters
    [CharacterSubCategory.Protagonist]: ['Name', 'Pronouns', 'Groups', 'Personality', 'Background', 'Physical Description', 'Dialogue Style'],
    [CharacterSubCategory.Antagonist]: ['Name', 'Pronouns', 'Groups', 'Personality', 'Background', 'Physical Description', 'Dialogue Style'],
    [CharacterSubCategory.SupportingCharacter]: ['Name', 'Pronouns', 'Groups', 'Personality', 'Background', 'Physical Description', 'Dialogue Style'],
    [CharacterSubCategory.MinorCharacter]: ['Name', 'Pronouns', 'Groups', 'Personality', 'Background', 'Physical Description', 'Dialogue Style'],
    [CharacterSubCategory.LoveInterest]: ['Name', 'Pronouns', 'Groups', 'Personality', 'Background', 'Physical Description', 'Dialogue Style'],
};

export const examples = [
    {
        title: 'Worldbuilding: Cultura Solarpunk',
        storyIdea: "Em uma cidade solarpunk construída a partir de coral vivo que se auto-repara, uma 'Cantora da Maré' que comunga com a consciência coral da cidade deve encontrar a fonte de uma praga necrótica de 'branqueamento' que ameaça matar a cidade. Ela suspeita de um bio-hacker dissidente dos níveis inferiores que acredita que a senciência da cidade é uma jaula para a humanidade.",
        category: 'Worldbuilding',
        subCategory: 'Culture',
        output: `| Campo | Descrição |
|---|---|
| Name | A Cultura Simbiótica de Coralia |
| Other Names | O Caminho do Coral, Os Filhos da Maré |
| Traditions and Customs | O 'Canto da Manutenção' diário, onde os cidadãos harmonizam com a frequência da cidade para guiar seu crescimento e reparo. O 'Festival do Desovar', um evento anual onde a cidade libera novos esporos de coral, e os cidadãos celebram com luzes bioluminescentes e música. |
| Language and dialects | A língua falada é o 'Marino', uma linguagem fluida com cliques e tons que imitam os sons do oceano. A 'Coral-fala' é uma linguagem telepática e empática usada pelos Cantores da Maré para se comunicar diretamente com a cidade. |
| Arts and Entertainment | Esculturas vivas, onde os artistas guiam o crescimento do coral para criar formas arquitetônicas e estátuas. Música bio-acústica gerada pelas vibrações da própria cidade. |`
    },
    {
        title: 'Characters: Antagonista Cinzento',
        storyIdea: "Em um mundo onde memórias podem ser fisicamente extraídas e negociadas como moeda, o 'Arquivista' controla o banco de memória global. Ele é visto como um tirano impiedoso que apaga a dissidência confiscando memórias. No entanto, ele secretamente acumula as memórias traumáticas da população para evitar o colapso social, arcando com o fardo psicológico sozinho. Uma jovem 'Lúcida' — imune à extração de memória — busca derrubá-lo.",
        category: 'Characters',
        subCategory: 'Antagonist',
        output: `| Campo | Descrição |
|---|---|
| Name | Arquivista Valerius |
| Pronouns | Ele/dele |
| Groups | O Coletivo Mnêmico (líder) |
| Personality | Implacável, paternalista e utilitarista. Valerius acredita genuinamente que o fim (a estabilidade social) justifica os meios (o roubo de memórias). Ele é isolado, carregando o peso de incontáveis traumas, o que o torna emocionalmente entorpecido. |
| Background | Foi o principal arquiteto do sistema de memória após as 'Guerras do Eco', um conflito devastador alimentado por traumas históricos. Ele viu a dor coletiva quase destruir o mundo e jurou nunca mais permitir isso. |
| Physical Description | Um homem mais velho com cabelo prateado impecavelmente penteado para trás. Seus olhos estão perpetuamente cansados e injetados. Veste túnicas minimalistas e de alta tecnologia. |
| Dialogue Style | Calmo, professoral e condescendente. Usa analogias sobre dados e sistemas para justificar suas ações, referindo-se a si mesmo como o 'cuidador' necessário da sociedade. |`
    },
    {
        title: 'Story Bible: Suspense Sci-Fi',
        storyIdea: "Uma 'Tradutora de Silêncio' — uma linguista que usa implantes neurais para decifrar padrões em ruído de fundo — acidentalmente descobre uma mensagem coerente e senciente escondida no silêncio entre as transmissões de rádio de buracos negros. A mensagem não é de alienígenas, mas do próprio universo, alertando sobre uma 'Entropia Inevitável' que está sendo acelerada por uma experiência de física quântica na Terra.",
        category: 'Story Bible',
        subCategory: 'Synopsis',
        output: `| Campo | Descrição |
|---|---|
| Synopsis | Elara, uma linguista de dados que vive isolada, ganha a vida encontrando significado em dados caóticos. Seu implante neural de última geração permite que ela perceba padrões que outros não conseguem. Durante um projeto pessoal, ela tropeça em uma linguagem complexa no ruído cósmico. A mensagem revela que o universo é uma entidade consciente e que um experimento terrestre, o 'Acelerador de Vácuo', está desfazendo as leis da física em um nível fundamental, acelerando a morte térmica do universo. Elara tenta alertar o mundo, mas é desacreditada e marcada como uma ameaça pela Dra. Aris Thorne, a líder do projeto. Perseguida, Elara deve usar sua habilidade única de 'ouvir' o universo para encontrar provas irrefutáveis antes que Thorne inicie a fase final do experimento, selando o destino de toda a existência. |`
    }
];