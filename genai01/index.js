// NVIDIA-hosted model via the OpenAI-compatible API.
// Set NVIDIA_API_KEY in your environment (see ../.env.example) — never
// hardcode a key in source; committed keys must be treated as compromised.
import OpenAI from "openai";

const apiKey = process.env.NVIDIA_API_KEY;
if (!apiKey) {
  console.error("Set NVIDIA_API_KEY first, e.g. NVIDIA_API_KEY=... node index.js");
  process.exit(1);
}

const openai = new OpenAI({
  apiKey,
  baseURL: "https://integrate.api.nvidia.com/v1",
});

async function main() {
  const completion = await openai.chat.completions.create({
    model: "openai/gpt-oss-20b",
    messages: [{ role: "user", content: process.argv[2] || "What is ChatGPT?" }],
    temperature: 1,
    top_p: 1,
    max_tokens: 4096,
    stream: true,
  });
  for await (const chunk of completion) {
    const reasoning = chunk.choices[0]?.delta?.reasoning_content;
    if (reasoning) process.stdout.write(reasoning);
    process.stdout.write(chunk.choices[0]?.delta?.content || "");
  }
  process.stdout.write("\n");
}

main().catch((err) => { console.error(err.message); process.exit(1); });
