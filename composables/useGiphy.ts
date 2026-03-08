import { GiphyFetch } from '@giphy/js-fetch-api';
import { ref } from 'vue';

export type GifResult = {
  id: string;
  title: string;
  url: string;
  previewUrl: string;
};

type GiphyImage = {
  url: string;
};

type GiphyPayload = {
  id: string;
  title: string;
  images: {
    original: GiphyImage;
    fixed_width: GiphyImage;
  };
};

function toMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }
  return String(error);
}

export function useGiphy() {
  const apiKey = import.meta.env.VITE_GIPHY_API_KEY ?? '';
  const client = apiKey ? new GiphyFetch(apiKey) : null;

  const results = ref<GifResult[]>([]);
  const isSearching = ref(false);
  const error = ref('');

  async function search(query: string): Promise<void> {
    const trimmed = query.trim();
    error.value = '';

    if (!trimmed) {
      results.value = [];
      return;
    }
    if (!client) {
      error.value = 'Missing VITE_GIPHY_API_KEY.';
      results.value = [];
      return;
    }

    isSearching.value = true;
    try {
      const response = await client.search(trimmed, { limit: 10 });
      results.value = (response.data as GiphyPayload[]).map((gif) => ({
        id: gif.id,
        title: gif.title,
        url: gif.images.original.url,
        previewUrl: gif.images.fixed_width.url,
      }));
    } catch (searchError) {
      results.value = [];
      error.value = toMessage(searchError);
    } finally {
      isSearching.value = false;
    }
  }

  function clearResults(): void {
    results.value = [];
    error.value = '';
  }

  return {
    clearResults,
    error,
    isSearching,
    results,
    search,
  };
}
