import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { vectorStore } from "./pinecone.js";

const loader = new PDFLoader("./data/DemoTech_Employee_Leave_Policy.pdf");

const docs = await loader.load();
//console.log(docs)
const textSplitter = new RecursiveCharacterTextSplitter({
  chunkSize: 1000,
  chunkOverlap: 200,
});

const allSplits = await textSplitter.splitDocuments(docs);
console.log(`Split documentation into ${allSplits.length} chunks.`);

//Then, embed and store all document splits using the vector_store you initialized:
try {
  await vectorStore.addDocuments(allSplits);
  console.log(`Indexed ${allSplits.length} chunks.`);
} catch (error) {
  console.error(error);
}