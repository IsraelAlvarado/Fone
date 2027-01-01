import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import { z } from 'zod';
import type { PublicConfig } from '../../shared/analysis.ts';
import { config } from './config.ts';
import { AppError } from './errors.ts';
import { analyzeText } from './gemini.ts';

const analyzeBody = z.object({ text: z.string().trim().min(1).max(config.maxTextLength) });

const limiter = rateLimit({
  ...config.rateLimit,
  handler: (_req, _res, next) => next(new AppError(429, 'RATE_LIMITED')),
});

export const routes = Router();

routes.get('/config', (_req, res) => {
  res.json({ maxTextLength: config.maxTextLength } satisfies PublicConfig);
});

routes.post('/analyze', limiter, async (req, res) => {
  const body = analyzeBody.safeParse(req.body);
  if (!body.success) throw new AppError(400, 'INVALID_INPUT');
  res.json(await analyzeText(body.data.text));
});
