import { z } from 'zod';

const positiveInt = z.coerce.number().int().positive();

const env = z
  .object({
    GEMINI_API_KEY: z.string().min(1),
    GEMINI_MODEL: z.string().trim().optional(),
    GEMINI_THINKING_LEVEL: z.enum(['low', 'medium', 'high']),
    GEMINI_TIMEOUT_MS: positiveInt,
    PORT: positiveInt,
    MAX_TEXT_LENGTH: positiveInt,
    RATE_LIMIT_WINDOW_MS: positiveInt,
    RATE_LIMIT_MAX: positiveInt,
    CORS_ORIGIN: z.string().optional(),
    TRUST_PROXY: z.coerce.number().int().nonnegative().default(0),
  })
  .parse(process.env);

export const config = {
  port: env.PORT,
  maxTextLength: env.MAX_TEXT_LENGTH,
  corsOrigins: env.CORS_ORIGIN?.split(',').map((origin) => origin.trim().replace(/\/+$/, '')).filter(Boolean) ?? [],
  trustProxy: env.TRUST_PROXY,
  rateLimit: { windowMs: env.RATE_LIMIT_WINDOW_MS, limit: env.RATE_LIMIT_MAX },
  gemini: {
    apiKey: env.GEMINI_API_KEY,
    model: env.GEMINI_MODEL || 'gemini-flash-latest',
    thinkingLevel: env.GEMINI_THINKING_LEVEL,
    timeout: env.GEMINI_TIMEOUT_MS,
  },
};
