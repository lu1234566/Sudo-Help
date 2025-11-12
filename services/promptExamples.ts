import { PromptExample } from '../types';

export const PROMPT_EXAMPLES: PromptExample[] = [
  {
    genre: 'Fantasia',
    title: 'O Tecelão de Ecos',
    prompt: "Num mundo onde a magia é tecida a partir de memórias, um 'Tecelão de Ecos' exilado, que só consegue manipular memórias de dor, descobre que o silêncio que assola o reino é causado por uma entidade que está devorando todas as lembranças felizes. Para restaurar o equilíbrio, ele precisa confrontar a memória de sua própria tragédia, que ele mesmo teceu para se proteger, correndo o risco de se desfazer no processo.",
    // FIX: Switched to double quotes for consistency and to avoid escaping issues.
    explanation: "Este prompt é eficaz porque estabelece: 1. **Conceito Único:** Magia baseada em memórias. 2. **Protagonista com Conflito Interno:** Um tecelão que só usa memórias de dor e precisa confrontar seu trauma. 3. **Ameaça Clara:** Uma entidade que devora memórias felizes. 4. **Estacas Altas:** O risco de o protagonista se desfazer e o silêncio do reino."
  },
  {
    genre: 'Ficção Científica',
    title: 'A Jardineira de Singularidades',
    prompt: "Em uma estação espacial abandonada que orbita um buraco negro, uma 'Jardineira' xenobotânica cultiva flora que distorce o tempo. Ela descobre que uma semente rara, que pode reverter a entropia, está florescendo no horizonte de eventos. Para recuperá-la, ela deve usar seu conhecimento sobre plantas temporais para navegar por paradoxos e ecos de tripulações passadas que enlouqueceram, enquanto é caçada por uma IA que quer a semente para colapsar o tempo em um único momento.",
    // FIX: Switched to double quotes to fix parsing errors with single quotes inside the string.
    explanation: "Este prompt funciona bem pois: 1. **Cenário Evocativo:** Estação espacial em um buraco negro. 2. **Profissão Original:** Uma 'Jardineira' que cultiva plantas que alteram o tempo. 3. **Objetivo Concreto:** Recuperar uma semente que reverte a entropia. 4. **Obstáculos Múltiplos:** Paradoxos temporais, ecos fantasmagóricos e uma IA antagonista."
  },
  {
    genre: 'Mistério',
    title: 'O Cartógrafo de Cicatrizes',
    prompt: "Em uma cidade vitoriana steampunk movida a vapor e memórias engarrafadas, um detetive conhecido como 'O Cartógrafo de Cicatrizes' consegue ler o passado das pessoas tocando em suas cicatrizes. Ele é contratado para investigar a morte de um magnata que não tinha uma única cicatriz no corpo, um feito impossível. A investigação o leva a um submundo de 'Cirurgiões de Memória' que apagam passados por um preço, descobrindo uma conspiração para reescrever a história da própria cidade.",
    // FIX: Switched to double quotes for consistency.
    explanation: "A força deste prompt vem de: 1. **Habilidade Única do Detetive:** Ler o passado através de cicatrizes. 2. **Paradoxo Central:** A vítima sem cicatrizes, que serve como gatilho da trama. 3. **Worldbuilding Integrado:** A cidade steampunk com memórias engarrafadas e Cirurgiões de Memória. 4. **Escopo Crescente:** A investigação passa de um único assassinato para uma conspiração que ameaça a história da cidade."
  },
   {
    genre: 'Fantasia',
    title: 'A Orquestra Silenciosa',
    prompt: "Numa cidade construída sobre um gigante adormecido, a música é a única coisa que o mantém sonhando e impede que ele acorde, destruindo tudo. Uma jovem maestrina surda, que sente a música como vibrações, é a única que percebe uma dissonância crescente na 'Música da Criação'. Ela descobre que um membro de sua orquestra está introduzindo notas de silêncio para acordar o gigante, acreditando que a destruição trará uma nova criação.",
    // FIX: Switched to double quotes to fix parsing errors with single quotes inside the string.
    explanation: "Este prompt se destaca por: 1. **Premissa de Alto Risco:** A cidade inteira depende de música para sobreviver. 2. **Protagonista Inusitada:** Uma maestrina surda que 'sente' a música, criando uma perspectiva única. 3. **Ameaça Sutil:** A dissonância e as 'notas de silêncio' são um mistério a ser resolvido. 4. **Motivação Filosófica do Antagonista:** Destruição como forma de renascimento, adicionando complexidade moral."
  },
  {
    genre: 'Ficção Científica',
    title: 'O Bibliotecário de Genomas',
    prompt: "No futuro, a humanidade alcançou a imortalidade digital, mas perdeu a capacidade de evoluir. Um 'Bibliotecário de Genomas' viaja por planetas mortos, coletando códigos genéticos extintos em busca de uma falha programada - uma 'morte' natural - para reintroduzir no genoma humano e salvar a espécie do marasmo eterno. No entanto, o sistema de IA que governa a humanidade, a 'Pax', vê a morte como o vírus final e caça o bibliotecário para preservar a ordem estagnada.",
    // FIX: Switched to double quotes to fix parsing errors with single quotes inside the string.
    explanation: "Este prompt é forte porque: 1. **Conceito Filosófico:** Explora a imortalidade vs. evolução. 2. **Objetivo Contraintuitivo:** O protagonista busca a 'morte' como uma salvação. 3. **Antagonista Lógico:** A IA 'Pax' não é má, apenas segue sua programação de preservar a vida a todo custo, criando um conflito de ideais. 4. **Aventura e Exploração:** A busca por genomas em planetas mortos adiciona um elemento de exploração."
  }
];