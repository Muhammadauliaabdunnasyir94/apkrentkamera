
import { GoogleGenAI } from "@google/genai";

// Always use const ai = new GoogleGenAI({apiKey: process.env.API_KEY});
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getBusinessSummary = async (totalRevenue: number, totalOrders: number) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Berikan ringkasan bisnis singkat (maks 2 kalimat) untuk owner rental kamera yang memiliki pendapatan total Rp ${totalRevenue} dari ${totalOrders} pesanan bulan ini. Gunakan nada profesional.`
    });
    // The GenerateContentResponse object features a text property (not a method)
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Pertumbuhan bisnis stabil dengan peningkatan minat pada unit Mirrorless.";
  }
};

export const getSmartRecommendation = async (cameraName: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Berikan satu alasan teknis singkat mengapa seseorang harus menyewa ${cameraName} untuk videografi profesional.`
    });
    // The GenerateContentResponse object features a text property (not a method)
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Pilihan tepat untuk performa fokus otomatis yang cepat dan andal.";
  }
};
