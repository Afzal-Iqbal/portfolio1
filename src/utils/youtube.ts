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

  return trimmed;
}

export function getYouTubeThumbnail(youtubeId: string): string | null {
  const id = extractYouTubeId(youtubeId);
  if (!id) return null;
  return `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
}
