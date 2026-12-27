import {
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  where,
} from 'firebase/firestore';
import {
  OWNER_EMAIL,
  OperationType,
  auth,
  db,
  handleFirestoreError,
} from '../firebase';
import type { EndingLetterContent, PhotoItem } from '../types';

const META_COLLECTION = 'treeMeta';
const META_DOC_ID = 'shared';
const PHOTOS_COLLECTION = 'treePhotos';
const MAX_IMAGE_DATA_URL_LEN = 680000;

export function isVerifiedOwner(user: User | null): boolean {
  return Boolean(
    user &&
      user.emailVerified &&
      user.email &&
      user.email.toLowerCase() === OWNER_EMAIL.toLowerCase()
  );
}

export async function signInOwnerWithGoogle(): Promise<User> {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  const result = await signInWithPopup(auth, provider);
  return result.user;
}

export async function signOutOwner(): Promise<void> {
  await signOut(auth);
}

function loadImgFromSrc(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') resolve(reader.result);
      else reject(new Error('Failed to read image file'));
    };
    reader.onerror = (err) => reject(err);
    reader.readAsDataURL(file);
  });
}

/**
 * Compresses any uploaded photo File or raw data URL into a crisp JPEG data URL
 * guaranteed to fit comfortably inside Firestore's 1 MB document limit.
 */
export async function compressImageToDataUrl(source: File | string): Promise<string> {
  const rawUrl = typeof source === 'string' ? source : await readFileAsDataUrl(source);
  const img = await loadImgFromSrc(rawUrl);

  let maxDim = 920;
  let quality = 0.8;
  let dataUrl = '';

  for (let attempt = 0; attempt < 5; attempt++) {
    const iw = img.naturalWidth || img.width;
    const ih = img.naturalHeight || img.height;
    const scale = Math.min(1, maxDim / Math.max(iw, ih, 1));
    const tw = Math.max(1, Math.round(iw * scale));
    const th = Math.max(1, Math.round(ih * scale));

    const canvas = document.createElement('canvas');
    canvas.width = tw;
    canvas.height = th;
    const ctx = canvas.getContext('2d');
    if (!ctx) break;
    ctx.fillStyle = '#141414';
    ctx.fillRect(0, 0, tw, th);
    ctx.drawImage(img, 0, 0, tw, th);

    dataUrl = canvas.toDataURL('image/jpeg', quality);
    if (dataUrl.length <= MAX_IMAGE_DATA_URL_LEN) {
      return dataUrl;
    }
    maxDim = Math.round(maxDim * 0.78);
    quality = Math.max(0.5, quality - 0.1);
  }

  return dataUrl.slice(0, MAX_IMAGE_DATA_URL_LEN);
}

export interface SharedCloudSnapshot {
  hasMeta: boolean;
  titleText?: string;
  endingLetter?: EndingLetterContent;
  photoOverrides: Record<
    number,
    { caption: string; subtitle: string; imageDataUrl: string }
  >;
}

/**
 * Public read called once on boot so any visitor opening the shared website link
 * immediately sees the owner's saved photos, captions, title, and ending letter.
 */
export async function fetchSharedTreeData(): Promise<SharedCloudSnapshot> {
  const result: SharedCloudSnapshot = {
    hasMeta: false,
    photoOverrides: {},
  };

  try {
    const metaSnap = await getDoc(doc(db, META_COLLECTION, META_DOC_ID));
    if (metaSnap.exists()) {
      const data = metaSnap.data();
      result.hasMeta = true;
      if (typeof data.titleText === 'string' && data.titleText.trim()) {
        result.titleText = data.titleText;
      }
      result.endingLetter = {
        salutation:
          typeof data.letterSalutation === 'string' ? data.letterSalutation : '',
        body: typeof data.letterBody === 'string' ? data.letterBody : '',
        signature:
          typeof data.letterSignature === 'string' ? data.letterSignature : '',
        dateText: typeof data.letterDateText === 'string' ? data.letterDateText : '',
      };
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, `${META_COLLECTION}/${META_DOC_ID}`);
  }

  try {
    const photosQuery = query(
      collection(db, PHOTOS_COLLECTION),
      where('photoId', '>=', 1),
      where('photoId', '<=', 30),
      limit(30)
    );
    const snap = await getDocs(photosQuery);
    snap.forEach((docSnap) => {
      const d = docSnap.data();
      if (typeof d.photoId === 'number') {
        result.photoOverrides[d.photoId] = {
          caption: typeof d.caption === 'string' ? d.caption : '',
          subtitle: typeof d.subtitle === 'string' ? d.subtitle : '',
          imageDataUrl: typeof d.imageDataUrl === 'string' ? d.imageDataUrl : '',
        };
      }
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, PHOTOS_COLLECTION);
  }

  return result;
}

export async function publishTreeMeta(params: {
  titleText: string;
  endingLetter: EndingLetterContent;
}): Promise<void> {
  const user = auth.currentUser;
  if (!isVerifiedOwner(user) || !user) return;

  const refPath = `${META_COLLECTION}/${META_DOC_ID}`;
  const docRef = doc(db, META_COLLECTION, META_DOC_ID);
  const payload = {
    titleText: params.titleText.slice(0, 60),
    letterSalutation: params.endingLetter.salutation.slice(0, 40),
    letterBody: params.endingLetter.body.slice(0, 1200),
    letterSignature: params.endingLetter.signature.slice(0, 32),
    letterDateText: params.endingLetter.dateText.slice(0, 32),
    ownerUid: user.uid,
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(docRef, payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, refPath);
  }
}

export async function publishTreePhoto(photo: PhotoItem): Promise<void> {
  const user = auth.currentUser;
  if (!isVerifiedOwner(user) || !user) return;

  let safeDataUrl = '';
  if (photo.customUrl) {
    if (photo.customUrl.length > MAX_IMAGE_DATA_URL_LEN) {
      safeDataUrl = await compressImageToDataUrl(photo.customUrl);
    } else if (
      photo.customUrl.startsWith('data:image/jpeg;base64,') ||
      photo.customUrl.startsWith('data:image/png;base64,') ||
      photo.customUrl.startsWith('data:image/webp;base64,')
    ) {
      safeDataUrl = photo.customUrl;
    } else {
      safeDataUrl = await compressImageToDataUrl(photo.customUrl);
    }
  }

  const refPath = `${PHOTOS_COLLECTION}/${photo.id}`;
  const docRef = doc(db, PHOTOS_COLLECTION, String(photo.id));
  const payload = {
    photoId: Math.round(photo.id),
    caption: photo.caption.slice(0, 60),
    subtitle: photo.subtitle.slice(0, 60),
    imageDataUrl: safeDataUrl,
    ownerUid: user.uid,
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(docRef, payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, refPath);
  }
}

export async function publishAllToCloud(params: {
  photos: PhotoItem[];
  titleText: string;
  endingLetter: EndingLetterContent;
}): Promise<void> {
  await publishTreeMeta({
    titleText: params.titleText,
    endingLetter: params.endingLetter,
  });
  for (const photo of params.photos) {
    await publishTreePhoto(photo);
  }
}
