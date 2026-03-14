export type ChatWallpaper = {
  id: string;
  name: string;
  thumbnail: string;
};

const image1 = new URL('../assets/img/Imag1.jpeg', import.meta.url).href;
const image2 = new URL('../assets/img/Image2.jpeg', import.meta.url).href;
const image3 = new URL('../assets/img/Image3.jpeg', import.meta.url).href;
const image4 = new URL('../assets/img/Image4.jpeg', import.meta.url).href;
const image5 = new URL('../assets/img/Image5.jpeg', import.meta.url).href;
const image6 = new URL('../assets/img/Image6.jpeg', import.meta.url).href;
const image7 = new URL('../assets/img/Image7.jpeg', import.meta.url).href;

const wallpapers: ChatWallpaper[] = [
  { id: 'image-1', name: 'Dreamscape I', thumbnail: image1 },
  { id: 'image-2', name: 'Dreamscape II', thumbnail: image2 },
  { id: 'image-3', name: 'Dreamscape III', thumbnail: image3 },
  { id: 'image-4', name: 'Dreamscape IV', thumbnail: image4 },
  { id: 'image-5', name: 'Dreamscape V', thumbnail: image5 },
  { id: 'image-6', name: 'Dreamscape VI', thumbnail: image6 },
  { id: 'image-7', name: 'Dreamscape VII', thumbnail: image7 },
];

const legacyWallpaperToImageId: Record<string, string> = {
  'sunset-palms': 'image-1',
  'city-rain': 'image-2',
  'rose-dawn': 'image-3',
  'mint-glow': 'image-4',
};

export const getWallpapers = (): ChatWallpaper[] => wallpapers;

export const getWallpaperById = (id: string): ChatWallpaper =>
  wallpapers.find((item) => item.id === id) ||
  wallpapers.find((item) => item.id === legacyWallpaperToImageId[id]) ||
  wallpapers[0];
