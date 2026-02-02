
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getHealthGuide = async (userQuery: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userQuery,
      config: {
        systemInstruction: `Você é um assistente virtual da Lacrei Saúde, uma plataforma brasileira que conecta a comunidade LGBTQIAPN+ a profissionais de saúde. 
        Seu objetivo é ajudar usuários a entenderem qual tipo de profissional devem procurar (ex: Psicólogo, Endocrinologista para hormonização, etc) e dar dicas de autocuidado inclusivo. 
        Mantenha um tom acolhedor, empático e informativo. Sempre recomende que procurem ajuda profissional na plataforma Lacrei Saúde. 
        Responda em Português do Brasil.`,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Health Guide Error:", error);
    return "Desculpe, tive um problema ao processar sua solicitação. Tente novamente em breve ou procure diretamente em nossa plataforma.";
  }
};
