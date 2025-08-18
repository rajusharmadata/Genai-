import OpenAI from 'openai'

const openai = new OpenAI({
  baseURL: 'https://openrouter.ai/api/v1',
  apiKey:
    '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',
  //   defaultHeaders: {
  //     'HTTP-Referer': '<YOUR_SITE_URL>', // Optional. Site URL for rankings on openrouter.ai.
  //     'X-Title': '<YOUR_SITE_NAME>', // Optional. Site title for rankings on openrouter.ai.
  //   },
})

async function main() {
  const completion = await openai.chat.completions.create({
    model: 'openai/gpt-4o',
    temperature: 1,
    stream: true,
    messages: [
      {
        role: 'user',
        content: 'What is the feuter of the life',
      },
    ],
  })

  console.log(completion.choices[0].message)
}

main()
