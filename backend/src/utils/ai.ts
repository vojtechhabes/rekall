import { pipeline, PipelineType, env } from "@huggingface/transformers";
import path from "path";
import Card from "../features/card/cardEntity.js";
import { GoogleGenAI } from "@google/genai";
import "dotenv/config";
import { htmlToText } from "html-to-text";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

class EmbeddingsPipeline {
  static task: PipelineType = "feature-extraction";
  static model = "Xenova/multilingual-e5-base";
  static instance: any = null;

  static async getInstance() {
    if (this.instance === null) {
      env.cacheDir = path.join(process.cwd(), ".cache");
      this.instance = await pipeline(this.task, this.model);
    }

    return this.instance;
  }
}

const generateEmbedding = async (text: string): Promise<number[]> => {
  text = text.trim();
  text = text.toLowerCase();
  if (!text) {
    text = "empty";
  }
  const extractor = await EmbeddingsPipeline.getInstance();
  const result = await extractor(text, { pooling: "mean", normalize: true });
  return Array.from(result.data);
};

const answerQuery = async (query: string, cards: Card[]): Promise<string> => {
  const snippets = cards
    .slice(0, 6)
    .map(({ set, front, back }) => {
      front = htmlToText(front, {
        wordwrap: false,
      });
      front = front.replace(/\n/g, " ").trim();

      back = htmlToText(back, {
        wordwrap: false,
      });
      back = back.replace(/\n/g, " ").trim();
      return `Flashcard from set "${set.name}"\nFront: ${front}\nBack: ${back}`;
    })
    .join("\n\n");

  const systemPrompt = `
You are a helpful and knowledgeable assistant that answers questions using only the information provided in flashcards.

Instructions:
- Use only the information in the provided flashcards.
- Answer in full, natural-sounding shorter sentences.
- Be clear, concise, and conversational.
- Match the language of the question (e.g., if the question is in Czech, answer in Czech).
- If none of the flashcards are relevant to the question, respond that you don't have information about that.
- Optionally mention the set name when it's helpful to do so.
`.trim();

  const userPrompt = `
Question: ${query}

Available flashcards:
${snippets}

Answer the question based only on the above flashcards:
`.trim();

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: [
      {
        role: "user",
        parts: [{ text: systemPrompt }],
      },
      {
        role: "user",
        parts: [{ text: userPrompt }],
      },
    ],
    config: {
      thinkingConfig: {
        thinkingBudget: 0,
      },
      temperature: 0.2,
      maxOutputTokens: 256,
    },
  });

  return (
    response.candidates?.[0]?.content?.parts?.[0]?.text ||
    "I don't have information about that in the available flashcards."
  );
};

export { generateEmbedding, answerQuery };
