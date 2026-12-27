import type { PhotoItem } from '../types';

function resolveMediaUrl(relativePath: string): string {
  if (typeof document !== 'undefined' && document.baseURI) {
    return new URL(relativePath, document.baseURI).href;
  }
  return `${import.meta.env.BASE_URL}${relativePath}`;
}

export const DEFAULT_PHOTOS: PhotoItem[] = [
  {
    id: 1,
    filename: '1.jpg',
    defaultUrl: resolveMediaUrl('media/01.jpg'),
    caption: '',
    subtitle: '',
  },
  {
    id: 2,
    filename: '2.jpg',
    defaultUrl: resolveMediaUrl('media/02.jpg'),
    caption: '',
    subtitle: '',
  },
  {
    id: 3,
    filename: '4.jpg',
    defaultUrl: resolveMediaUrl('media/03.jpg'),
    caption: '',
    subtitle: '',
  },
  {
    id: 4,
    filename: '5.jpg',
    defaultUrl: resolveMediaUrl('media/04.jpg'),
    caption: '',
    subtitle: '',
  },
  {
    id: 5,
    filename: '6.jpg',
    defaultUrl: resolveMediaUrl('media/05.jpg'),
    caption: '',
    subtitle: '',
  },
  {
    id: 6,
    filename: '7.jpg',
    defaultUrl: resolveMediaUrl('media/06.jpg'),
    caption: '',
    subtitle: '',
  },
  {
    id: 7,
    filename: '8.jpg',
    defaultUrl: resolveMediaUrl('media/07.jpg'),
    caption: '',
    subtitle: '',
  },
  {
    id: 8,
    filename: '9.jpg',
    defaultUrl: resolveMediaUrl('media/08.jpg'),
    caption: '',
    subtitle: '',
  },
  {
    id: 9,
    filename: '10.jpg',
    defaultUrl: resolveMediaUrl('media/09.jpg'),
    caption: '',
    subtitle: '',
  },
  {
    id: 10,
    filename: '11.jpg',
    defaultUrl: resolveMediaUrl('media/10.jpg'),
    caption: '',
    subtitle: '',
  },
  {
    id: 11,
    filename: '12.jpg',
    defaultUrl: resolveMediaUrl('media/11.jpg'),
    caption: '',
    subtitle: '',
  },
  {
    id: 12,
    filename: '13.jpg',
    defaultUrl: resolveMediaUrl('media/12.jpg'),
    caption: '',
    subtitle: '',
  },
  {
    id: 13,
    filename: '14.jpg',
    defaultUrl: resolveMediaUrl('media/13.jpg'),
    caption: '',
    subtitle: '',
  },
  {
    id: 14,
    filename: '15.jpg',
    defaultUrl: resolveMediaUrl('media/14.jpg'),
    caption: '',
    subtitle: '',
  },
  {
    id: 15,
    filename: '16.jpg',
    defaultUrl: resolveMediaUrl('media/15.jpg'),
    caption: '',
    subtitle: '',
  },
  {
    id: 16,
    filename: '17.jpg',
    defaultUrl: resolveMediaUrl('media/16.jpg'),
    caption: '',
    subtitle: '',
  },
];
