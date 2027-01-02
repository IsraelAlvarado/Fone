# Fone

Aprende inglés con pronunciación, traducción y contexto.

```bash
cp .env.example .env
npm install
npm run dev
```

Completa `GEMINI_API_KEY` en `.env`. Producción: `npm run build && npm start`.

## Despliegue

Ambos servicios usan la raíz del repositorio.

| Plataforma | Variables |
| --- | --- |
| Vercel | `VITE_API_URL=https://<api>.up.railway.app/api` |
| Railway | `GEMINI_API_KEY`, `GEMINI_MODEL` (opcional, por defecto `gemini-flash-latest`), `GEMINI_MODELS` (opcional, limita el selector), `GEMINI_API_VERSION` (opcional), `GEMINI_THINKING_LEVEL`, `GEMINI_TIMEOUT_MS`, `MAX_TEXT_LENGTH`, `MAX_AUDIO_MB` (opcional), `GEMINI_MEDIA_TIMEOUT_MS` (opcional), `GEMINI_MEDIA_THINKING_LEVEL` (opcional), `RATE_LIMIT_WINDOW_MS`, `RATE_LIMIT_MAX`, `TRUST_PROXY=1`, `CORS_ORIGIN=https://<web>.vercel.app` |
