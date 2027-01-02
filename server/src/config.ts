import { z } from 'zod';

const positiveInt = z.coerce.number().int().positive();

const env = z
  .object({
    GEMINI_API_KEY: z.string().min(1),
    GEMINI_MODEL: z.string().trim().optional(),
    GEMINI_MODELS: z.string().optional(),
    GEMINI_API_VERSION: z.string().trim().optional(),
    GEMINI_THINKING_LEVEL: z.enum(['low', 'medium', 'high']),
    GEMINI_TIMEOUT_MS: positiveInt,
    PORT: positiveInt,
    MAX_AUDIO_MB: positiveInt.default(14),
    GEMINI_MEDIA_THINKING_LEVEL: z.enum(['low', 'medium', 'high']).default('medium'),
    GEMINI_MEDIA_TIMEOUT_MS: positiveInt.default(180000),
    MAX_TEXT_LENGTH: positiveInt,
    RATE_LIMIT_WINDOW_MS: positiveInt,
    RATE_LIMIT_MAX: positiveInt,
    CORS_ORIGIN: z.string().optional(),
    TRUST_PROXY: z.coerce.number().int().nonnegative().default(0),
  })
  .parse(process.env);

const list = (value?: string) => value?.split(',').map((item) => item.trim()).filter(Boolean) ?? [];

export const config = {
  port: env.PORT,
  maxTextLength: env.MAX_TEXT_LENGTH,
  maxAudioMb: env.MAX_AUDIO_MB,
  corsOrigins: list(env.CORS_ORIGIN).map((origin) => origin.replace(/\/+$/, '')),
  trustProxy: env.TRUST_PROXY,
  rateLimit: { windowMs: env.RATE_LIMIT_WINDOW_MS, limit: env.RATE_LIMIT_MAX },
  gemini: {
    apiKey: env.GEMINI_API_KEY,
    model: env.GEMINI_MODEL || 'gemini-flash-latest',
    models: list(env.GEMINI_MODELS),
    apiVersion: env.GEMINI_API_VERSION || 'v1beta',
    thinkingLevel: env.GEMINI_THINKING_LEVEL,
    timeout: env.GEMINI_TIMEOUT_MS,
    mediaThinkingLevel: env.GEMINI_MEDIA_THINKING_LEVEL,
    mediaTimeout: env.GEMINI_MEDIA_TIMEOUT_MS,
  },
};
