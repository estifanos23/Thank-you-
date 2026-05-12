export type MediaType = 'image' | 'video';

export interface GalleryItem {
  id: string;
  type: MediaType;
  url: string;
  thumbnailUrl: string;
  title: string;
  category: string;
  aspectRatio: 'square' | 'portrait' | 'landscape';
}
