import { Pinecone } from '@pinecone-database/pinecone';
import { PineconeEmbeddings, PineconeStore } from '@langchain/pinecone'
import env from '../config/env.js';

export const embeddings = new PineconeEmbeddings({
  model: "multilingual-e5-large",
  apiKey: env.PINECONE_API_KEY
});

const pc = new Pinecone({
  apiKey: env.PINECONE_API_KEY,
});

export const pineconeIndex = pc.Index(env.PINECONE_INDEX);
export const vectorStore = new PineconeStore(embeddings, {
  pineconeIndex,
  namespace: env.PINECONE_NAMESPACE,
  maxConcurrency: 5,
});