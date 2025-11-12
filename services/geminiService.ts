import { GoogleGenAI, GenerateContentResponse, Type } from "@google/genai";
import { GenerationOptions, MainCategory, StoryBibleSubCategory, WorldbuildingSubCategory, CharacterSubCategory, ConsistencyReport, GeneratedStory, Soundscape, NarrativeTone, StyleConsistencyReport, EmotionalArc, Glossary, ParsedRow } from '../types';
import { FIELDS_MAP, TONE_PRESETS } from '../constants';
import { parseMarkdownTable } from "./tableParser";
import { storyToMarkdown } from "./storyParser";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const getToneDescription = (tone: NarrativeTone) => {
    return TONE_PRESETS.find(p => p.value === tone)?.description || 'Um tom padrão.';
};

const generatePrompt = (options: GenerationOptions): string => {
    const { storyIdea, mainCategory, subCategory, narrativeTone } = options;
    const fields = FIELDS_MAP[subCategory] || ['Conteúdo'];
    const toneDescription = getToneDescription(narrativeTone);

    return `
      **Tarefa:** Gerar uma seção detalhada para uma "Bíblia de Mundo" de uma história de ficção.

      **Ideia Central da História:**
      ${storyIdea}

      **Seção a ser Gerada:** ${mainCategory} - ${subCategory}

      **Tom Narrativo Desejado:** ${narrativeTone}.
      **Descrição do Tom:** ${toneDescription}

      **Instruções:**
      1.  Com base na **Ideia Central da História**, preencha os campos abaixo de forma criativa e consistente.
      2.  Adote o **Tom Narrativo Desejado** em todas as descrições. O texto deve evocar a atmosfera descrita.
      3.  Seja detalhado e inspirador, fornecendo material rico para um escritor.
      4.  Formate a saída **exclusivamente** como uma tabela Markdown com duas colunas: "Campo" e "Descrição".
      5.  **NÃO** inclua nenhuma outra explicação, introdução ou texto fora da tabela.
      6.  Os campos a serem preenchidos são: ${fields.join(', ')}.

      **Exemplo de Saída:**
      | Campo | Descrição |
      |---|---|
      | ${fields[0]} | [Descrição detalhada no tom ${narrativeTone}] |
      | ${fields[1]} | [Descrição detalhada no tom ${narrativeTone}] |
    `;
};

const callGemini = async (prompt: string): Promise<string> => {
    try {
        const response: GenerateContentResponse = await ai.models.generateContent({
            model: 'gemini-2.5-pro',
            contents: prompt,
        });
        return response.text;
    } catch (error) {
        console.error("Gemini API call failed:", error);
        throw new Error("A chamada para a API Gemini falhou. Verifique o console para mais detalhes.");
    }
};

export const generateSingleSection = async (options: GenerationOptions): Promise<string> => {
    const prompt = generatePrompt(options);
    return callGemini(prompt);
};

export const generateFullBible = async (options: GenerationOptions): Promise<Record<string, ParsedRow[]>> => {
    const bible: Record<string, ParsedRow[]> = {};
    for (const subCategory in FIELDS_MAP) {
        let mainCategory: MainCategory;
        if (Object.values(StoryBibleSubCategory).includes(subCategory as any)) {
            mainCategory = MainCategory.StoryBible;
        } else if (Object.values(WorldbuildingSubCategory).includes(subCategory as any)) {
            mainCategory = MainCategory.Worldbuilding;
        } else {
            mainCategory = MainCategory.Characters;
        }
        
        const sectionOptions: GenerationOptions = { ...options, mainCategory, subCategory };
        const markdown = await generateSingleSection(sectionOptions);
        const parsed = parseMarkdownTable(markdown);
        bible[subCategory] = parsed;
        await new Promise(resolve => setTimeout(resolve, 300));
    }
    return bible;
};

export const generateImageForInspiration = async (content: string): Promise<{ imageBase64: string, prompt: string }> => {
    const promptGeneratorPrompt = `
      **Tarefa:** Crie um prompt de geração de imagem em inglês, detalhado e evocativo, para um modelo de IA como o Imagen. O prompt deve capturar a essência do texto a seguir, focando nos elementos visuais, atmosfera e estilo.

      **Texto de Referência (em português):**
      "${content}"

      **Instruções:**
      1.  Analise o texto para identificar os principais sujeitos, cenários, objetos, cores, iluminação e emoções.
      2.  Traduza e expanda esses conceitos para um prompt em inglês.
      3.  Use palavras-chave descritivas (ex: "ethereal lighting", "intricate details", "dramatic composition", "cinematic", "hyperrealistic", "oil painting").
      4.  O prompt deve ser uma única string concisa.
      5.  **Sua resposta deve conter apenas o prompt em inglês, sem nenhuma outra formatação, texto ou aspas.**

      **Exemplo:**
      Texto de referência: "Uma cidade solarpunk construída em coral vivo, com uma praga necrótica de branqueamento."
      Sua resposta: "Bioluminescent solarpunk city carved from living coral, shimmering with ethereal light, contrasted by a creeping necrotic white plague, cinematic, hyper-detailed, epic composition."
    `;

    const imagePromptResponse = await callGemini(promptGeneratorPrompt);
    const imagePrompt = imagePromptResponse.trim();

    const response = await ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: imagePrompt,
        config: {
          numberOfImages: 1,
          outputMimeType: 'image/jpeg',
          aspectRatio: '16:9',
        },
    });

    if (!response.generatedImages || response.generatedImages.length === 0) {
        throw new Error("A API não retornou nenhuma imagem.");
    }

    const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
    return { imageBase64: base64ImageBytes, prompt: imagePrompt };
};

export const checkConsistency = async (bibleMarkdown: string): Promise<ConsistencyReport> => {
    const prompt = `
        **Tarefa:** Analise a "Bíblia de Mundo" fornecida em formato Markdown em busca de inconsistências lógicas, de continuidade ou de tom.

        **Bíblia de Mundo:**
        ${bibleMarkdown}

        **Instruções:**
        1.  Leia atentamente todas as seções.
        2.  Identifique quaisquer contradições (ex: um personagem descrito como pacifista em uma seção e violento em outra; uma tecnologia que não deveria existir segundo a lore).
        3.  Formate sua resposta **exclusivamente** como um objeto JSON.
        4.  O JSON deve ter a seguinte estrutura:
            \`\`\`json
            {
              "isConsistent": boolean,
              "inconsistencies": [
                {
                  "description": "Descrição detalhada da inconsistência.",
                  "conflictingSections": ["Nome da Seção 1", "Nome da Seção 2"]
                }
              ]
            }
            \`\`\`
        5.  Se nenhuma inconsistência for encontrada, defina "isConsistent" como \`true\` e deixe "inconsistencies" como um array vazio.
        6.  Seja preciso e objetivo em suas descrições.
    `;

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-pro',
        contents: prompt,
        config: {
            responseMimeType: 'application/json',
            responseSchema: {
                type: Type.OBJECT,
                properties: {
                    isConsistent: { type: Type.BOOLEAN },
                    inconsistencies: {
                        type: Type.ARRAY,
                        items: {
                            type: Type.OBJECT,
                            properties: {
                                description: { type: Type.STRING },
                                conflictingSections: {
                                    type: Type.ARRAY,
                                    items: { type: Type.STRING }
                                }
                            }
                        }
                    }
                }
            }
        },
    });

    return JSON.parse(response.text) as ConsistencyReport;
};

export const proposeCorrection = async (description: string): Promise<any> => { return {}; };

export const generateStory = async (options: GenerationOptions, bibleContext: string): Promise<GeneratedStory> => {
    const { storyIdea, narrativeTone } = options;
    const toneDescription = getToneDescription(narrativeTone);

    const prompt = `
      **Tarefa:** Gerar uma história curta completa com base na ideia central, no tom narrativo e na bíblia de mundo fornecida.

      **Ideia Central da História:**
      ${storyIdea}

      **Tom Narrativo Desejado:** ${narrativeTone}.
      **Descrição do Tom:** ${toneDescription}
      
      **Bíblia de Mundo (Contexto):**
      ${bibleContext}

      **Instruções:**
      1.  Crie uma história coesa e envolvente que explore a **Ideia Central** e utilize os elementos da **Bíblia de Mundo**.
      2.  A história deve ter um começo, meio e fim claros.
      3.  Escreva toda a história no **Tom Narrativo Desejado**.
      4.  Formate a saída **exclusivamente** como um objeto JSON.
      5.  **NÃO** inclua nenhuma outra explicação, introdução ou texto fora do JSON.
      6.  A estrutura do JSON deve ser a seguinte:
          \`\`\`json
          {
            "title": "Um Título Criativo para a História",
            "subtitle": "Um subtítulo opcional e evocativo",
            "synopsis": "Uma sinopse concisa da história gerada.",
            "chapters": [
              {
                "number": 1,
                "title": "Título do Capítulo 1",
                "summary": "Um breve resumo do que acontece neste capítulo.",
                "text": "O texto completo do capítulo 1..."
              },
              {
                "number": 2,
                "title": "Título do Capítulo 2",
                "summary": "Um breve resumo do que acontece neste capítulo.",
                "text": "O texto completo do capítulo 2..."
              }
            ],
            "epilogue": "Um epílogo para concluir a história, se aplicável."
          }
          \`\`\`
      7.  Gere de 2 a 4 capítulos.
    `;

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-pro',
        contents: prompt,
        config: {
            responseMimeType: 'application/json',
            responseSchema: {
                type: Type.OBJECT,
                properties: {
                    title: { type: Type.STRING },
                    subtitle: { type: Type.STRING },
                    synopsis: { type: Type.STRING },
                    chapters: {
                        type: Type.ARRAY,
                        items: {
                            type: Type.OBJECT,
                            properties: {
                                number: { type: Type.INTEGER },
                                title: { type: Type.STRING },
                                summary: { type: Type.STRING },
                                text: { type: Type.STRING },
                            },
                            required: ['number', 'title', 'summary', 'text']
                        }
                    },
                    epilogue: { type: Type.STRING }
                },
                 required: ['title', 'synopsis', 'chapters']
            }
        },
    });

    return JSON.parse(response.text) as GeneratedStory;
};


export const generateSoundscape = async (storyIdea: string): Promise<Soundscape> => {
    const prompt = `
    Crie uma "Paisagem Sonora Conceitual" para a seguinte ideia de história.
    Ideia: "${storyIdea}"
    Formate a resposta como um JSON com "title", "description", e uma lista de "elements" com "element" e "detail".
    `;
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: { responseMimeType: 'application/json' }
    });
    return JSON.parse(response.text) as Soundscape;
};

export const analyzeStyleConsistency = async (bible: Record<string, any>, tone: NarrativeTone): Promise<StyleConsistencyReport> => {
    const bibleText = JSON.stringify(bible);
    const prompt = `
    Analise o texto desta bíblia de mundo em relação ao tom narrativo '${tone}'.
    Texto: ${bibleText}
    Responda em JSON com "summary" e uma lista de "suggestions" com "area", "quote", e "suggestion".
    `;
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-pro',
        contents: prompt,
        config: { responseMimeType: 'application/json' }
    });
    return JSON.parse(response.text) as StyleConsistencyReport;
};

export const analyzeEmotionalArc = async (story: GeneratedStory): Promise<EmotionalArc> => {
    const storyText = storyToMarkdown(story);
    const prompt = `
    Analise o arco emocional da seguinte história.
    História: ${storyText}
    Responda em JSON com "arcData" (uma lista de objetos com "chapter", "score" de -10 a 10, e "label"), "analysis" e "suggestion".
    `;
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-pro',
        contents: prompt,
        config: { responseMimeType: 'application/json' }
    });
    return JSON.parse(response.text) as EmotionalArc;
};


export const generateGlossary = async (bible: Record<string, any>): Promise<Glossary> => {
    const bibleText = JSON.stringify(bible);
    const prompt = `
    Crie um glossário a partir desta bíblia de mundo.
    Texto: ${bibleText}
    Responda como um objeto JSON onde as chaves são os termos e os valores são as descrições.
    `;
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-pro',
        contents: prompt,
        config: { responseMimeType: 'application/json' }
    });
    return JSON.parse(response.text) as Glossary;
};