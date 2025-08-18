



import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey:
    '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',
  baseURL: 'https://integrate.api.nvidia.com/v1',
})

async function main() {
  const completion = await openai.chat.completions.create({
    model: 'openai/gpt-oss-20b',
    messages: [{ role: 'user', content: 'what is the chatgpt' }],
    temperature: 1,
    top_p: 1,
    max_tokens: 4096,
    stream: true,
  })

  for await (const chunk of completion) {
    const reasoning = chunk.choices[0]?.delta?.reasoning_content
    if (reasoning) process.stdout.write(reasoning)
    process.stdout.write(chunk.choices[0]?.delta?.content || '')
  }
}

main()
