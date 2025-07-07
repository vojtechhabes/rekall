import { pipeline, PipelineType, env } from "@huggingface/transformers";
import path, { normalize } from "path";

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

export { generateEmbedding };
