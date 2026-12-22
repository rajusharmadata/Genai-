// OpenRouter via the OpenAI-compatible API.
// Set OPENROUTER_API_KEY in your environment (see ../.env.example).
import OpenAI from "openai";

const apiKey = process.env.OPENROUTER_API_KEY;
if (!apiKey) {
  console.error("Set OPENROUTER_API_KEY first, e.g. OPENROUTER_API_KEY=... node open__api.js");
  process.exit(1);
}

const openai = new OpenAI({ baseURL: "https://openrouter.ai/api/v1", apiKey });

async function main() {
  const completion = await openai.chat.completions.create({
    model: "openai/gpt-4o",
    temperature: 1,
    stream: false,
    messages: [{ role: "user", content: process.argv[2] || "What is the future of life?" }],
  });
  console.log(completion.choices[0].message.content);
}

main().catch((err) => { console.error(err.message); process.exit(1); });
