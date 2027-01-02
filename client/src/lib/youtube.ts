export interface YouTubePlayerApi {
  loadVideoById(options: { videoId: string; startSeconds: number; endSeconds?: number }): void;
  pauseVideo(): void;
  getCurrentTime(): number;
  getPlayerState(): number;
  destroy(): void;
}

interface YouTubeNamespace {
  Player: new (element: HTMLElement, options: object) => YouTubePlayerApi;
}

declare global {
  interface Window {
    YT?: YouTubeNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

export const playerState = { ended: 0, playing: 1 };

let api: Promise<YouTubeNamespace> | undefined;

export function loadYouTubeApi() {
  api ??= new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://www.youtube.com/iframe_api';
    script.onerror = () => {
      api = undefined;
      script.remove();
      reject(new Error('youtube'));
    };
    window.onYouTubeIframeAPIReady = () => resolve(window.YT!);
    document.head.append(script);
  });
  return api;
}
