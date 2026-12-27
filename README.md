# LangChain RAG: answers from a company policy PDF

A small Node.js project that answers HR questions from a PDF instead of from the model's general knowledge. It splits the document into chunks, stores them in Pinecone, finds the chunks closest to a question, and passes them to an LLM on Groq to write the answer.

The sample document is a leave policy for DemoTech, a fictional company.

## How it works

```mermaid
flowchart LR
    subgraph ingest["Ingest (run once)"]
        pdf["Policy PDF"] --> split["Split into chunks<br/>1000 characters, 200 overlap"]
        split --> embed["Embed<br/>multilingual-e5-large"]
    end

    embed --> db[("Pinecone index")]

    subgraph ask["Ask (server.js)"]
        question["Question"] --> search["Similarity search<br/>top 3 chunks"]
        search --> prompt["Prompt:<br/>context + question"]
        prompt --> llm["Groq<br/>gpt-oss-120b"]
        llm --> answer["Answer"]
    end

    db --> search
```

The prompt tells the model to use only the retrieved context, and to say it doesn't know when the answer isn't there.

## Tech

| Part | Used for |
| --- | --- |
| [LangChain.js](https://js.langchain.com) | PDF loading, text splitting, vector store and LLM wrappers |
| [Pinecone](https://www.pinecone.io) | Vector database and hosted embeddings (`multilingual-e5-large`) |
| [Groq](https://groq.com) | Runs the LLM (`openai/gpt-oss-120b`, temperature 0) |

## Run it locally

You need Node.js 20 or newer, a [Pinecone API key](https://app.pinecone.io) and a [Groq API key](https://console.groq.com/keys).

1. Clone the project and install its packages:

   ```bash
   git clone https://github.com/ashish135/langchain-llm-rag-project.git
   cd langchain-llm-rag-project
   npm install
   ```

2. Create your `.env` file, then fill in the two API keys:

   ```bash
   cp .env.example .env
   ```

   | Variable | What it is |
   | --- | --- |
   | `GROQ_API_KEY` | Groq key, used to generate the answer |
   | `PINECONE_API_KEY` | Pinecone key, used for embeddings and search |
   | `PINECONE_INDEX` | Index name. Created in step 3 if it doesn't exist |
   | `PINECONE_NAMESPACE` | Namespace inside the index that holds this document |

3. Create the Pinecone index:

   ```bash
   node src/services/createIndex.js
   ```

4. Load the PDF into it. Run this once, because each run adds the chunks again:

   ```bash
   node src/services/ingest.js
   ```

5. Ask the question:

   ```bash
   node server.js
   ```

Run the commands from the project root, because the PDF path is relative to it.

## Try your own question or document

- **Question:** change `question` in `server.js`. The default asks how much annual leave carries forward; the policy allows up to 10 days of paid time off.
- **Document:** put a PDF in `data/`, update the path in `src/services/ingest.js`, set a new `PINECONE_NAMESPACE` so the documents don't mix, and run the ingest step again. Update the "HR assistant for DemoTech" line in the `server.js` prompt to match.
- **Embedding model:** if you change it in `src/services/pinecone.js`, the `dimension` in `src/services/createIndex.js` must match the new model (it is 1024 now), and you need a new index.

## Project structure

```text
├── data/
│   └── DemoTech_Employee_Leave_Policy.pdf   # Sample document
├── src/
│   ├── config/env.js                        # Loads environment variables
│   ├── llm.js                               # Groq model and generateResponse()
│   └── services/
│       ├── createIndex.js                   # Creates the Pinecone index
│       ├── ingest.js                        # Loads, splits and stores the PDF
│       └── pinecone.js                      # Embeddings and vector store
├── .env.example
└── server.js                                # Retrieves context and asks the LLM
```

## Common problems

| Problem | Cause |
| --- | --- |
| "PINECONE_API_KEY not provided" | There is no `.env` file in the project root, or the key is empty |
| Pinecone says the index was not found | Step 3 was skipped, or `PINECONE_INDEX` doesn't match |
| The answer is always "I don't know" | Step 4 was skipped, or `PINECONE_NAMESPACE` changed after loading the PDF |
| The same text is retrieved more than once | The ingest step was run more than once. Clear the namespace in Pinecone and run it again |

## Current limits

- The question is set in the code. There is no API or chat interface yet.
- Answers don't show which part of the document they came from.
