import { Pinecone } from "@pinecone-database/pinecone";
import env from "../config/env.js";

const pc = new Pinecone({
  apiKey: env.PINECONE_API_KEY,
});

const indexName = env.PINECONE_INDEX;

const { indexes = [] } = await pc.listIndexes();

const indexExists = indexes.some(
  (index) => index.name === indexName
);

if (!indexExists) {
  await pc.createIndex({
    name: indexName,
    dimension: 1024,
    metric: "cosine",
    spec: {
      serverless: {
        cloud: "aws",
        region: "us-east-1",
      },
    },
    waitUntilReady: true,
  });

  console.log(`Index "${indexName}" created successfully.`);
} else {
  console.log(`Index "${indexName}" already exists.`);
}