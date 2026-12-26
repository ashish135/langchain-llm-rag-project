import { ChatGroq } from "@langchain/groq"
import env from "./config/env.js";

const llm = await new ChatGroq({
  model: "openai/gpt-oss-120b",
  apiKey: env.GROQ_API_KEY,
  temperature: 0
});

export const generateResponse = async (prompt) => {
  const response = await llm.invoke(prompt)
  return response.content;
}