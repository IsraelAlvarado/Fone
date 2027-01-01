import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import cors from 'cors';
import express from 'express';
import { config } from './config.ts';
import { errorHandler } from './errors.ts';
import { routes } from './routes.ts';

const app = express();
const webRoot = fileURLToPath(new URL('../../client/dist', import.meta.url));

app.disable('x-powered-by');
app.set('trust proxy', config.trustProxy);
if (config.corsOrigins.length) app.use(cors({ origin: config.corsOrigins }));
app.use(express.json());
app.use('/api', routes);

if (existsSync(webRoot)) {
  app.use(express.static(webRoot));
  app.get('/{*path}', (_req, res) => res.sendFile(join(webRoot, 'index.html')));
}

app.use(errorHandler);
app.listen(config.port, () => console.log(`API en el puerto ${config.port}`));
