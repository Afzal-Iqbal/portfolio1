export function extractYouTubeId(input: string): string {
  const trimmed = input.trim();
  if (!trimmed) return '';

  // Already a raw 11-char ID
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
    return trimmed;
  }

  try {
    const url = new URL(trimmed);
    if (url.hostname.includes('youtu.be')) {
      return url.pathname.replace('/', '').split('/')[0] || '';
    }
    if (url.searchParams.has('v')) {
      return url.searchParams.get('v') || '';
    }
    const embedMatch = url.pathname.match(/\/embed\/([a-zA-Z0-9_-]{11})/);
    if (embedMatch) {
      return embedMatch[1];
    }
    const shortsMatch = url.pathname.match(/\/shorts\/([a-zA-Z0-9_-]{11})/);
    if (shortsMatch) {
      return shortsMatch[1];
    }
  } catch {
    // Not a valid URL, fall back to trimmed string
  }

  return '';
}

export function getYouTubeThumbnail(youtubeId: string): string | null {
  const id = extractYouTubeId(youtubeId);
  if (!id) return null;
  return `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
}

export interface DemoEmbedOptions {
  autoplay: boolean;
  mute: boolean;
  loop: boolean;
  controls: boolean;
}

export interface ResolvedDemoMedia {
  kind: 'youtube' | 'video' | 'iframe' | 'none';
  thumbnailUrl: string | null;
  getEmbedUrl: (opts: DemoEmbedOptions) => string;
}

export function resolveDemoMedia(rawInput: string): ResolvedDemoMedia {
  const input = (rawInput || '').trim();
  if (!input) {
    return { kind: 'none', thumbnailUrl: null, getEmbedUrl: () => '' };
  }

  // 1. YouTube URL or 11-char ID
  const ytId = extractYouTubeId(input);
  if (ytId) {
    return {
      kind: 'youtube',
      thumbnailUrl: `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`,
      getEmbedUrl: ({ autoplay, mute, loop, controls }) => {
        const params = new URLSearchParams({
          autoplay: autoplay ? '1' : '0',
          mute: mute ? '1' : '0',
          loop: loop ? '1' : '0',
          playlist: ytId,
          controls: controls ? '1' : '0',
          rel: '0',
          modestbranding: '1',
          playsinline: '1'
        });
        return `https://www.youtube-nocookie.com/embed/${ytId}?${params.toString()}`;
      }
    };
  }

  // 2. Direct video files (.mp4, .webm, .ogg, .mov)
  if (/\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(input)) {
    return {
      kind: 'video',
      thumbnailUrl: null,
      getEmbedUrl: () => input
    };
  }

  // 3. Google Drive share link -> /preview
  const driveMatch = input.match(/drive\.google\.com\/file\/d\/([^/]+)/i);
  if (driveMatch) {
    const fileId = driveMatch[1];
    return {
      kind: 'iframe',
      thumbnailUrl: null,
      getEmbedUrl: () => `https://drive.google.com/file/d/${fileId}/preview`
    };
  }

  // 4. Loom share link -> /embed
  const loomMatch = input.match(/loom\.com\/(?:share|embed)\/([a-zA-Z0-9]+)/i);
  if (loomMatch) {
    const loomId = loomMatch[1];
    return {
      kind: 'iframe',
      thumbnailUrl: null,
      getEmbedUrl: ({ autoplay, mute }) =>
        `https://www.loom.com/embed/${loomId}?autoplay=${autoplay ? '1' : '0'}&muted=${mute ? '1' : '0'}`
    };
  }

  // 5. Vimeo link -> player.vimeo.com
  const vimeoMatch = input.match(/vimeo\.com\/(\d+)/i);
  if (vimeoMatch) {
    const vimeoId = vimeoMatch[1];
    return {
      kind: 'iframe',
      thumbnailUrl: null,
      getEmbedUrl: ({ autoplay, mute, loop }) =>
        `https://player.vimeo.com/video/${vimeoId}?autoplay=${autoplay ? '1' : '0'}&muted=${mute ? '1' : '0'}&loop=${loop ? '1' : '0'}`
    };
  }

  // 6. Any other http/https URL -> embed in iframe directly on the page
  if (/^https?:\/\//i.test(input)) {
    return {
      kind: 'iframe',
      thumbnailUrl: null,
      getEmbedUrl: () => input
    };
  }

  return { kind: 'none', thumbnailUrl: null, getEmbedUrl: () => '' };
}
