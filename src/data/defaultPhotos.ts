import type { PhotoItem } from '../types';

function resolveMediaUrl(file: string): string {
  const rel = `media/${file}`;
  if (typeof window !== 'undefined' && typeof document !== 'undefined') {
    return new URL(rel, document.baseURI).href;
  }
  return `${import.meta.env.BASE_URL}${rel}`;
}

export const DEFAULT_PHOTOS: PhotoItem[] = [
  {
    id: 1,
    filename: '1.jpg',
    defaultUrl: resolveMediaUrl('01.jpg'),
    caption: '黑白胶片里的搞怪瞬间',
    subtitle: 'NO.01 · 默契抓拍',
  },
  {
    id: 2,
    filename: '2.jpg',
    defaultUrl: resolveMediaUrl('02.jpg'),
    caption: '冬夜炭火与温暖烟火气',
    subtitle: 'NO.02 · 围炉时光',
  },
  {
    id: 3,
    filename: '4.jpg',
    defaultUrl: resolveMediaUrl('03.jpg'),
    caption: '涂抹出紫红与绿的原野',
    subtitle: 'NO.03 · 共同画作',
  },
  {
    id: 4,
    filename: '5.jpg',
    defaultUrl: resolveMediaUrl('04.jpg'),
    caption: '夜色里安静生长的小树',
    subtitle: 'NO.04 · 河畔微光',
  },
  {
    id: 5,
    filename: '6.jpg',
    defaultUrl: resolveMediaUrl('05.jpg'),
    caption: '一束温柔的粉白花束',
    subtitle: 'NO.05 · 浪漫心意',
  },
  {
    id: 6,
    filename: '7.jpg',
    defaultUrl: resolveMediaUrl('06.jpg'),
    caption: '睡颜是最安静的风景',
    subtitle: 'NO.06 · 安心一刻',
  },
  {
    id: 7,
    filename: '8.jpg',
    defaultUrl: resolveMediaUrl('07.jpg'),
    caption: '金色鱼群与灿烂笑脸',
    subtitle: 'NO.07 · 流光之夜',
  },
  {
    id: 8,
    filename: '9.jpg',
    defaultUrl: resolveMediaUrl('08.jpg'),
    caption: '在辽阔草原张开双臂',
    subtitle: 'NO.08 · 草原微风',
  },
  {
    id: 9,
    filename: '10.jpg',
    defaultUrl: resolveMediaUrl('09.jpg'),
    caption: '橙色外套与草垛奇遇',
    subtitle: 'NO.09 · 玩心瞬间',
  },
  {
    id: 10,
    filename: '11.jpg',
    defaultUrl: resolveMediaUrl('10.jpg'),
    caption: '海风吹乱头发也值得记录',
    subtitle: 'NO.10 · 北冰洋岸边',
  },
  {
    id: 11,
    filename: '12.jpg',
    defaultUrl: resolveMediaUrl('11.jpg'),
    caption: '一起在旷野策马举手',
    subtitle: 'NO.11 · 自由草原',
  },
  {
    id: 12,
    filename: '13.jpg',
    defaultUrl: resolveMediaUrl('12.jpg'),
    caption: '68°58\'N 摩尔曼斯克雨天',
    subtitle: 'NO.12 · 北极圈坐标',
  },
  {
    id: 13,
    filename: '14.jpg',
    defaultUrl: resolveMediaUrl('13.jpg'),
    caption: '把整片绿色极光握在手心',
    subtitle: 'NO.13 · 欧若拉之夜',
  },
];
