
import { GoogleGenAI } from "@google/genai";
import { Product } from '../types';

// FIX: Refactored to align with @google/genai coding guidelines.
// - Initialize GoogleGenAI directly with the API key from environment variables.
// - Removed manual checks for the API key, assuming it's configured.
// - Restructured the generateContent call to use the `systemInstruction` config property.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getGeminiResponse(query: string, products: Product[]): Promise<string> {
    const model = 'gemini-2.5-flash';

    const systemInstruction = `You are SmartInventory's AI assistant.
Analyze the provided JSON inventory data to answer the user's question.
Respond in clear, concise language. Format your responses nicely using markdown where appropriate (e.g., lists for multiple items).
If asked for low stock items, list all products where the quantity is less than or equal to the reorderLevel.
When suggesting a reorder quantity, a simple rule is to suggest ordering enough to bring the stock to double the reorder level.`;

    const inventoryDataString = JSON.stringify(products.map(p => ({
        name: p.name,
        productId: p.productId,
        category: p.category,
        quantity: p.quantity,
        reorderLevel: p.reorderLevel,
        price: p.price
    })), null, 2);

    const contents = `INVENTORY DATA:\n\`\`\`json\n${inventoryDataString}\n\`\`\`\n\nUSER QUESTION:\n${query}`;

    try {
        const response = await ai.models.generateContent({
            model: model,
            contents: contents,
            config: {
                systemInstruction: systemInstruction,
            },
        });
        return response.text;
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Failed to get response from AI assistant.");
    }
}
