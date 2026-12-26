// Live content API from the MotoHuddle backend (public routes, no login needed).
// Override the server with VITE_API_BASE_URL in a .env file, e.g. http://localhost:8080/api/v1
export const API_BASE_URL: string =
  (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, '') ||
  'https://bikecommunity.onrender.com/api/v1';

export interface ContentCoords {
  latitude: number | string;
  longitude: number | string;
}

export interface ContentImage {
  url: string;
  caption?: string;
}

export interface ContentCategory {
  categoryId: string;
  name: string;
  description?: string;
  imageUrl?: string;
  sortOrder: number;
  itemCount: number;
}

export interface ContentItem {
  contentId: string;
  title: string;
  description?: string;
  difficultyLevel?: 'Easy' | 'Medium' | 'Hard' | string;
  ratings?: number;
  recommendedDuration?: string;
  image?: string | null;
  bannerImages?: ContentImage[];
  galleryImages?: ContentImage[];
  startCoords?: ContentCoords;
  destinationCoords?: ContentCoords;
}

interface ApiResponse<T> {
  data?: T;
  status: number;
  message?: string;
}

const getJson = async <T>(path: string, signal?: AbortSignal): Promise<T> => {
  const res = await fetch(`${API_BASE_URL}${path}`, { signal });
  const body = (await res.json().catch(() => null)) as ApiResponse<T> | null;
  // The backend also puts a status code inside the JSON body.
  if (!res.ok || !body || body.status >= 400 || body.data === undefined) {
    throw new Error(body?.message || `Request failed (${res.status})`);
  }
  return body.data;
};

/** GET /content/categories */
export const fetchContentCategories = async (signal?: AbortSignal) => {
  const data = await getJson<{ categories: ContentCategory[] }>('/content/categories', signal);
  return data.categories.filter(c => c.itemCount > 0);
};

/** GET /content/categories/:categoryId/items */
export const fetchCategoryItems = async (categoryId: string, signal?: AbortSignal) => {
  const data = await getJson<{ items: ContentItem[] }>(
    `/content/categories/${encodeURIComponent(categoryId)}/items`,
    signal,
  );
  // De-duplicate by title (the live data has a repeated entry).
  const seen = new Set<string>();
  return data.items.filter(item => {
    const key = item.title.trim().toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
};

const toPoint = (c?: ContentCoords) => {
  if (!c) return null;
  const lat = Number(c.latitude);
  const lng = Number(c.longitude);
  return Number.isFinite(lat) && Number.isFinite(lng) ? { lat, lng } : null;
};

/** Google Maps link: directions for a route with a separate start, otherwise the place itself. */
export const mapsUrlFor = (item: ContentItem): string => {
  const start = toPoint(item.startCoords);
  const end = toPoint(item.destinationCoords);
  if (start && end && (Math.abs(start.lat - end.lat) > 0.05 || Math.abs(start.lng - end.lng) > 0.05)) {
    return `https://www.google.com/maps/dir/?api=1&origin=${start.lat},${start.lng}&destination=${end.lat},${end.lng}&travelmode=driving`;
  }
  const point = end || start;
  return point
    ? `https://www.google.com/maps/search/?api=1&query=${point.lat},${point.lng}`
    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.title)}`;
};

/** Descriptions are stored as lines; the first line is a short summary. */
export const splitDescription = (description?: string) => {
  const lines = (description || '').split('\n').map(l => l.trim()).filter(Boolean);
  return { summary: lines[0] || '', body: lines.slice(1).join(' ') };
};
