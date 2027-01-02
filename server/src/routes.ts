import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import multer from 'multer';
import { z } from 'zod';
import type { ModelList, PublicConfig } from '../../shared/analysis.ts';
import { config } from './config.ts';
import { AppError } from './errors.ts';
import { analyzeMedia, analyzeText, listModels } from './gemini.ts';
import { audioExtensions, audioMimeType, parseLink } from './media.ts';

const analyzeBody = z.object({ text: z.string().trim().min(1).max(config.maxTextLength), model: z.string().optional() });

const linkBody = z.object({ url: z.url({ protocol: /^https$/ }), model: z.string().optional() });

const upload = multer({ limits: { fileSize: config.maxAudioMb * 1024 * 1024, files: 1 } });

async function checkModel(model?: string) {
  if (model && !(await listModels()).some(({ id }) => id === model)) throw new AppError(400, 'MODEL_UNAVAILABLE');
  return model || undefined;
}

const limiter = rateLimit({
  ...config.rateLimit,
  handler: (_req, _res, next) => next(new AppError(429, 'RATE_LIMITED')),
});

export const routes = Router();

routes.get('/config', (_req, res) => {
  const { maxTextLength, maxAudioMb } = config;
  res.json({ maxTextLength, maxAudioMb, audioExtensions } satisfies PublicConfig);
});

routes.get('/models', async (_req, res) => {
  res.json({ models: await listModels(), defaultModel: config.gemini.model } satisfies ModelList);
});

routes.post('/analyze', limiter, async (req, res) => {
  const body = analyzeBody.safeParse(req.body);
  if (!body.success) throw new AppError(400, 'INVALID_INPUT');
  const { text, model } = body.data;
  res.json(await analyzeText(text, await checkModel(model)));
});

routes.post('/songs/link', limiter, async (req, res) => {
  const body = linkBody.safeParse(req.body);
  if (!body.success) throw new AppError(400, 'UNSUPPORTED_MEDIA');
  const { input, media } = parseLink(body.data.url);
  res.json({ ...(await analyzeMedia(input, await checkModel(body.data.model))), media });
});

routes.post('/songs/file', limiter, upload.single('file'), async (req, res) => {
  const mimeType = req.file && audioMimeType(req.file.originalname, req.file.mimetype);
  if (!req.file || !mimeType) throw new AppError(400, 'UNSUPPORTED_MEDIA');
  const input = { type: 'audio' as const, data: req.file.buffer.toString('base64'), mime_type: mimeType };
  res.json(await analyzeMedia(input, await checkModel(req.body.model)));
});
