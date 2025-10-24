import { GoogleGenAI, GenerateContentResponse, Type, Modality } from "@google/genai";
import { ChatMessage } from '../types';

// This function creates a new client instance for each call
// to ensure it uses the most up-to-date API key, especially for Veo.
const getAiClient = () => {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
        console.warn("API_KEY not found. AI features might be limited.");
        return null;
    }
    return new GoogleGenAI({ apiKey });
};

export const chatWithGemini = async (history: ChatMessage[], newMessage: string): Promise<string> => {
    const ai = getAiClient();
    if (!ai) return "Le funzionalità AI sono disabilitate. Per favore, fornisci una API Key valida.";
    
    try {
        const chat = ai.chats.create({
            model: 'gemini-2.5-flash',
            history: history,
        });
        const result = await chat.sendMessage({ message: newMessage });
        return result.text;
    } catch (error) {
        console.error("Gemini Chat Error:", error);
        return "Spiacente, si è verificato un errore durante la comunicazione con l'AI.";
    }
};

export const generateImage = async (prompt: string, aspectRatio: string): Promise<string> => {
    const ai = getAiClient();
    if (!ai) throw new Error("API Key non configurata.");
    
    const fullPrompt = `Fotografia di prodotto professionale e di lusso di un grillz, gioiello per denti. ${prompt}. Fotorealistico, illuminazione drammatica, su un supporto di marmo nero.`;

    const response = await ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: fullPrompt,
        config: {
            numberOfImages: 1,
            outputMimeType: 'image/jpeg',
            aspectRatio: aspectRatio as "1:1" | "3:4" | "4:3" | "9:16" | "16:9",
        },
    });
    
    if (!response.generatedImages || response.generatedImages.length === 0) {
        throw new Error("La generazione dell'immagine non ha prodotto risultati.");
    }
    return response.generatedImages[0].image.imageBytes;
};


export const generateVideo = async (prompt: string, imageFile: File | null, aspectRatio: '16:9' | '9:16'): Promise<any> => {
    // Veo requires its own key selection flow. Re-create client.
    const hasApiKey = await (window as any).aistudio.hasSelectedApiKey();
    if (!hasApiKey) {
        await (window as any).aistudio.openSelectKey();
    }
    const ai = getAiClient();
    if (!ai) throw new Error("API Key non configurata per la generazione video.");

    let imagePayload: { imageBytes: string; mimeType: string; } | undefined = undefined;
    if (imageFile) {
        const base64Data = await fileToBase64(imageFile);
        imagePayload = { imageBytes: base64Data, mimeType: imageFile.type };
    }

    let operation = await ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt,
        ...(imagePayload && { image: imagePayload }),
        config: {
            numberOfVideos: 1,
            resolution: '720p',
            aspectRatio,
        }
    });
    return operation;
};

export const checkVideoOperation = async (operation: any): Promise<any> => {
    const ai = getAiClient();
    if (!ai) throw new Error("API Key non configurata.");
    return await ai.operations.getVideosOperation({ operation });
};


const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve((reader.result as string).split(',')[1]);
        reader.onerror = error => reject(error);
    });
};

const fileToGenerativePart = async (file: File) => {
    const base64EncodedData = await fileToBase64(file);
    return {
        inlineData: { data: base64EncodedData, mimeType: file.type },
    };
};


export const analyzeWithGemini = async (prompt: string, file: File): Promise<string> => {
    const ai = getAiClient();
    if (!ai) return "Le funzionalità AI sono disabilitate.";

    const modelName = file.type.startsWith('video/') ? 'gemini-2.5-pro' : 'gemini-2.5-flash';
    
    try {
        const filePart = await fileToGenerativePart(file);
        const textPart = { text: prompt };
        
        const response = await ai.models.generateContent({
            model: modelName,
            contents: { parts: [textPart, filePart] },
        });

        return response.text;
    } catch (error) {
        console.error(`Gemini Analysis Error (${modelName}):`, error);
        return "Spiacente, si è verificato un errore durante l'analisi del file.";
    }
};
