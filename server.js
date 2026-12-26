import { generateResponse } from "./src/llm.js";

const prompt = "How many leaves DemoCompany employee can carry forward?";
const response = await generateResponse(prompt);

console.log(response)