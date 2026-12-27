import type { EndingLetterContent, PhotoItem, TitlePlacement, TreeOffset } from '../types';
import { DEFAULT_PHOTOS } from '../data/defaultPhotos';

const STORAGE_KEY_CAPTIONS = 'galaxy_xmas_captions_v4';
const STORAGE_KEY_LAYOUT = 'galaxy_xmas_layout_v1';
const STORAGE_KEY_ENDING_LETTER = 'galaxy_xmas_ending_letter_v2';
const PHOTO_KEY_PREFIX = 'v3_';
const DB_NAME = 'galaxy_xmas_media_v1';
const STORE_PHOTOS = 'photos';
const STORE_AUDIO = 'audio';

function openDB(): Promise<IDBDatabase | null> {
  if (typeof indexedDB === 'undefined') return Promise.resolve(null);
  return new Promise((resolve) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_PHOTOS)) {
        db.createObjectStore(STORE_PHOTOS);
      }
      if (!db.objectStoreNames.contains(STORE_AUDIO)) {
        db.createObjectStore(STORE_AUDIO);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => resolve(null);
  });
}

export function loadSavedCaptions(): Record<number, { caption: string; subtitle: string }> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_CAPTIONS);
    if (!raw) return {};
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

export function saveCaptions(photos: PhotoItem[]): void {
  try {
    const map: Record<number, { caption: string; subtitle: string }> = {};
    for (const p of photos) {
      map[p.id] = { caption: p.caption, subtitle: p.subtitle };
    }
    localStorage.setItem(STORAGE_KEY_CAPTIONS, JSON.stringify(map));
  } catch {
    // Ignore storage quota issues
  }
}

export async function saveCustomPhoto(id: number, dataUrl: string): Promise<void> {
  const db = await openDB();
  if (!db) return;
  return new Promise((resolve) => {
    const tx = db.transaction(STORE_PHOTOS, 'readwrite');
    tx.objectStore(STORE_PHOTOS).put(dataUrl, `${PHOTO_KEY_PREFIX}${id}`);
    tx.oncomplete = () => resolve();
    tx.onerror = () => resolve();
  });
}

export async function loadCustomPhotos(): Promise<Record<number, string>> {
  const db = await openDB();
  if (!db) return {};
  return new Promise((resolve) => {
    const tx = db.transaction(STORE_PHOTOS, 'readonly');
    const store = tx.objectStore(STORE_PHOTOS);
    const out: Record<number, string> = {};
    const req = store.openCursor();
    req.onsuccess = () => {
      const cursor = req.result;
      if (cursor) {
        const keyStr = String(cursor.key);
        if (keyStr.startsWith(PHOTO_KEY_PREFIX)) {
          const id = Number(keyStr.slice(PHOTO_KEY_PREFIX.length));
          if (typeof cursor.value === 'string' && !Number.isNaN(id)) {
            out[id] = cursor.value;
          }
        }
        cursor.continue();
      } else {
        resolve(out);
      }
    };
    req.onerror = () => resolve(out);
  });
}

export async function clearCustomPhoto(id: number): Promise<void> {
  const db = await openDB();
  if (!db) return;
  return new Promise((resolve) => {
    const tx = db.transaction(STORE_PHOTOS, 'readwrite');
    tx.objectStore(STORE_PHOTOS).delete(`${PHOTO_KEY_PREFIX}${id}`);
    tx.oncomplete = () => resolve();
    tx.onerror = () => resolve();
  });
}

export async function clearAllCustomMedia(): Promise<void> {
  try {
    localStorage.removeItem(STORAGE_KEY_CAPTIONS);
  } catch {
    // ignore
  }
  const db = await openDB();
  if (!db) return;
  return new Promise((resolve) => {
    const tx = db.transaction(STORE_PHOTOS, 'readwrite');
    tx.objectStore(STORE_PHOTOS).clear();
    tx.oncomplete = () => resolve();
    tx.onerror = () => resolve();
  });
}

export interface StoredAudio {
  name: string;
  blob: Blob;
}

export async function saveCustomAudio(name: string, blob: Blob): Promise<void> {
  const db = await openDB();
  if (!db) return;
  return new Promise((resolve) => {
    const tx = db.transaction(STORE_AUDIO, 'readwrite');
    tx.objectStore(STORE_AUDIO).put({ name, blob }, 'custom_bgm');
    tx.oncomplete = () => resolve();
    tx.onerror = () => resolve();
  });
}

export async function loadCustomAudio(): Promise<StoredAudio | null> {
  const db = await openDB();
  if (!db) return null;
  return new Promise((resolve) => {
    const tx = db.transaction(STORE_AUDIO, 'readonly');
    const req = tx.objectStore(STORE_AUDIO).get('custom_bgm');
    req.onsuccess = () => {
      const val = req.result;
      if (val && val.blob instanceof Blob && typeof val.name === 'string') {
        resolve(val);
      } else {
        resolve(null);
      }
    };
    req.onerror = () => resolve(null);
  });
}

export async function clearCustomAudio(): Promise<void> {
  const db = await openDB();
  if (!db) return;
  return new Promise((resolve) => {
    const tx = db.transaction(STORE_AUDIO, 'readwrite');
    tx.objectStore(STORE_AUDIO).delete('custom_bgm');
    tx.oncomplete = () => resolve();
    tx.onerror = () => resolve();
  });
}

export async function hydrateInitialPhotos(): Promise<PhotoItem[]> {
  const captions = loadSavedCaptions();
  const customPhotos = await loadCustomPhotos();
  return DEFAULT_PHOTOS.map((item) => ({
    ...item,
    customUrl: customPhotos[item.id] ?? null,
    caption: captions[item.id]?.caption ?? item.caption,
    subtitle: captions[item.id]?.subtitle ?? item.subtitle,
  }));
}

export const DEFAULT_TREE_OFFSET: TreeOffset = { x: 0, y: 0, z: 0 };
export const DEFAULT_TITLE_PLACEMENT: TitlePlacement = {
  text: '星河圣诞树',
  x: 28,
  y: 24,
};

interface SavedLayout {
  treeOffset?: TreeOffset;
  titlePlacement?: TitlePlacement;
}

export function loadSavedLayout(): {
  treeOffset: TreeOffset;
  titlePlacement: TitlePlacement;
} {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_LAYOUT);
    if (!raw) {
      return {
        treeOffset: DEFAULT_TREE_OFFSET,
        titlePlacement: DEFAULT_TITLE_PLACEMENT,
      };
    }
    const parsed = JSON.parse(raw) as SavedLayout;
    return {
      treeOffset: {
        x: Number.isFinite(parsed.treeOffset?.x) ? parsed.treeOffset!.x : 0,
        y: Number.isFinite(parsed.treeOffset?.y) ? parsed.treeOffset!.y : 0,
        z: Number.isFinite(parsed.treeOffset?.z) ? parsed.treeOffset!.z : 0,
      },
      titlePlacement: {
        text:
          typeof parsed.titlePlacement?.text === 'string' && parsed.titlePlacement.text.trim()
            ? parsed.titlePlacement.text
            : DEFAULT_TITLE_PLACEMENT.text,
        x: Number.isFinite(parsed.titlePlacement?.x)
          ? parsed.titlePlacement!.x
          : DEFAULT_TITLE_PLACEMENT.x,
        y: Number.isFinite(parsed.titlePlacement?.y)
          ? parsed.titlePlacement!.y
          : DEFAULT_TITLE_PLACEMENT.y,
      },
    };
  } catch {
    return {
      treeOffset: DEFAULT_TREE_OFFSET,
      titlePlacement: DEFAULT_TITLE_PLACEMENT,
    };
  }
}

export function saveLayout(treeOffset: TreeOffset, titlePlacement: TitlePlacement): void {
  try {
    localStorage.setItem(STORAGE_KEY_LAYOUT, JSON.stringify({ treeOffset, titlePlacement }));
  } catch {
    // ignore
  }
}

export const DEFAULT_ENDING_LETTER: EndingLetterContent = {
  salutation: 'Annie你好：',
  body: '翻看完这一张张照片，好像又和你一起走过了一遍那些闪闪发光的日子。\n\n从炭火微暖的冬夜，到风吹过的辽阔草原，再到摩尔曼斯克雨天与手心里的绿色极光，以这封信为我们的相识做个收尾。\n\n本来有好多话想说的，写了又删最后一个字也没留。原来真的一夜之间会想清楚很多事，过去想知道原因，现在的我已经不需要知道了，不是因为过去不重要，而是因为它已经发生了。\n\n细腻，真诚，勇敢且纯真，这就是我的底色；\n我不会改变，终有一天你会知道；\n你很难，再遇到下一个这样的人。\n\n祝你遇到你所爱的那个人',
  signature: '',
  dateText: '2026 · 圣诞夜',
};

export function loadEndingLetter(): EndingLetterContent {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_ENDING_LETTER);
    if (!raw) return DEFAULT_ENDING_LETTER;
    const parsed = JSON.parse(raw) as Partial<EndingLetterContent>;
    return {
      salutation:
        typeof parsed.salutation === 'string'
          ? parsed.salutation
          : DEFAULT_ENDING_LETTER.salutation,
      body: typeof parsed.body === 'string' ? parsed.body : DEFAULT_ENDING_LETTER.body,
      signature:
        typeof parsed.signature === 'string' ? parsed.signature : DEFAULT_ENDING_LETTER.signature,
      dateText:
        typeof parsed.dateText === 'string' ? parsed.dateText : DEFAULT_ENDING_LETTER.dateText,
    };
  } catch {
    return DEFAULT_ENDING_LETTER;
  }
}

export function saveEndingLetter(content: EndingLetterContent): void {
  try {
    localStorage.setItem(STORAGE_KEY_ENDING_LETTER, JSON.stringify(content));
  } catch {
    // ignore
  }
}

