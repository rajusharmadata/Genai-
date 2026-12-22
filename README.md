# GenAI

Generative AI practice — small Node.js experiments calling LLM APIs through
the OpenAI-compatible client.

## Experiments

| File | Provider | Env var needed |
|---|---|---|
| `genai01/index.js` | NVIDIA integrate API (streaming) | `NVIDIA_API_KEY` |
| `genai01/open__api.js` | OpenRouter | `OPENROUTER_API_KEY` |

## Run

```bash
cd genai01
npm install
NVIDIA_API_KEY=your-key node index.js "Explain transformers in 2 lines"
OPENROUTER_API_KEY=your-key node open__api.js
```

Keys are read from environment variables only (see `.env.example` for the
names). Earlier revisions of these files contained hardcoded keys; those
keys are compromised and must be rotated/revoked at the provider — removing
them from the latest commit does not erase git history.

## Author

**Raju Sharma** — B.Tech CSE '27, Delhi, India

- LinkedIn: [linkedin.com/in/rajukumarlinkd](https://www.linkedin.com/in/rajukumarlinkd)
- Portfolio: [devraju.netlify.app](https://devraju.netlify.app)
- GitHub: [@rajusharmadata](https://github.com/rajusharmadata)
