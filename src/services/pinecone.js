import { Pinecone } from '@pinecone-database/pinecone';
import { PineconeEmbeddings, PineconeStore } from '@langchain/pinecone'

import env from '../config/env';

export const embeddings = new PineconeEmbeddings({
  model: "multilingual-e5-large",
});

const pc = new Pinecone({
  apiKey: env.PINECONE_API_KEY,
});

export const pineconeIndex = pc.Index(env.PINECONE_INDEX);
export const pineconeNamespace = "demotech-company";
export const vectorStore = new PineconeStore(embeddings, {
  pineconeIndex,
  pineconeNamespace,
  maxConcurrency: 5,
});