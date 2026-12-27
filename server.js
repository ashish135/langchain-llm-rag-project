import { generateResponse } from "./src/llm.js";
import { vectorStore } from "./src/services/pinecone.js";

const question = "How many annual leaves can an DemoTech employee carry forword? Check with company name.";

const documents = await vectorStore.similaritySearch(
  question,
  3
);

const context = documents
  .map((doc) => doc.pageContent)
  .join("\n\n");

const prompt = `
You are an HR assistant for DemoTech.

Answer the question using only the provided context.
If the answer is not available, say you don't know.

Context:
${context}

Question:
${question}
`;

const response = await generateResponse(prompt);

console.log(response);