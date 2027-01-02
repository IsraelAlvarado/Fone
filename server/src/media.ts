import { extname } from 'node:path';
import type { Media } from '../../shared/analysis.ts';
import { AppError } from './errors.ts';
import type { MediaInput } from './gemini.ts';

const mimeTypes: Record<string, string> = {
  '.mp3': 'audio/mp3',
  '.m4a': 'audio/m4a',
  '.wav': 'audio/wav',
  '.ogg': 'audio/ogg',
  '.flac': 'audio/flac',
  '.aac': 'audio/aac',
};

export const audioExtensions = Object.keys(mimeTypes);

export const audioMimeType = (name: string, declared?: string) =>
  mimeTypes[extname(name).toLowerCase()] ?? (declared === 'audio/mpeg' ? mimeTypes['.mp3'] : undefined);

const youtubeId = ({ hostname, pathname, searchParams }: URL) => {
  const host = hostname.replace(/^(www|m|music)\./, '');
  const id =
    host === 'youtu.be'
      ? pathname.slice(1)
      : host === 'youtube.com'
        ? (searchParams.get('v') ?? pathname.match(/^\/shorts\/([^/]+)/)?.[1])
        : undefined;
  return id && /^[\w-]{11}$/.test(id) ? id : undefined;
};

export function parseLink(link: string): { input: MediaInput; media: Media } {
  const url = new URL(link);
  const videoId = youtubeId(url);
  if (videoId) {
    return {
      input: { type: 'video', uri: `https://www.youtube.com/watch?v=${videoId}`, resolution: 'low' },
      media: { kind: 'youtube', videoId },
    };
  }
  const mimeType = audioMimeType(url.pathname);
  if (!mimeType) throw new AppError(400, 'UNSUPPORTED_MEDIA');
  return { input: { type: 'audio', uri: url.href, mime_type: mimeType }, media: { kind: 'audio', url: url.href } };
}
