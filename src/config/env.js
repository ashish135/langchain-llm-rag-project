import { configDotenv } from "dotenv";
configDotenv();

if (!process.env.PINECONE_API_KEY) {
  throw Error("PINECONE_API_KEY not provided");
}

const env = {
  GROQ_API_KEY: process.env.GROQ_API_KEY,
  PINECONE_API_KEY: process.env.PINECONE_API_KEY,
  PINECONE_INDEX: process.env.PINECONE_INDEX,
  PINECONE_NAMESPACE: process.env.PINECONE_NAMESPACE
};

export default env;