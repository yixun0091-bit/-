import { r as __toESM } from "./rolldown-runtime-nwr4M8im.js";
import { C as ChevronLeft, D as CameraOff, E as Camera, O as require_client, S as ChevronRight, T as Check, _ as FileText, a as Trees, b as Cloud, c as Play, d as Music, f as Move, g as ImagePlus, h as Images, i as Upload, l as Pencil, m as LogOut, n as VolumeX, o as Sparkles, p as Mail, r as Volume2, s as RotateCcw, t as X, u as Pause, v as Eye, w as ChevronDown, x as ChevronUp, y as EyeOff } from "./vendor-BFyAOAg4.js";
import { a as Environment, c as useFrame, d as require_react, i as Lightformer, l as useThree, n as EffectComposer, o as OrbitControls, r as Vignette, s as Canvas, t as Bloom, u as require_jsx_runtime } from "./three-r3f-DVteBRWv.js";
import { n as Zo, t as Pc } from "./mediapipe-BbLDoSRC.js";
import { $ as TubeGeometry, B as Object3D, C as ExtrudeGeometry, F as MathUtils, W as Quaternion, X as Shape, at as Vector3, c as BufferAttribute, d as CanvasTexture, f as CatmullRomCurve3, h as Color, l as BufferGeometry, q as SRGBColorSpace, x as Euler } from "./three-core-DGGynUfN.js";
import { _ as initializeApp, a as query, c as Ye, d as serverTimestamp, f as GoogleAuthProvider, g as signOut, h as signInWithPopup, i as limit, l as collection, m as onAuthStateChanged, n as getDocFromServer, o as setDoc, p as getAuth, r as getDocs, s as where, t as getDoc, u as getFirestore } from "./firebase-B4wFfIdD.js";
// \0vite/modulepreload-polyfill.js
(function polyfill() {
	const relList = document.createElement("link").relList;
	if (relList && relList.supports && relList.supports("modulepreload")) return;
	for (const link of document.querySelectorAll("link[rel=\"modulepreload\"]")) processPreload(link);
	new MutationObserver((mutations) => {
		for (const mutation of mutations) {
			if (mutation.type !== "childList") continue;
			for (const node of mutation.addedNodes) if (node.tagName === "LINK" && node.rel === "modulepreload") processPreload(node);
		}
	}).observe(document, {
		childList: true,
		subtree: true
	});
	function getFetchOpts(link) {
		const fetchOpts = {};
		if (link.integrity) fetchOpts.integrity = link.integrity;
		if (link.referrerPolicy) fetchOpts.referrerPolicy = link.referrerPolicy;
		if (link.crossOrigin === "use-credentials") fetchOpts.credentials = "include";
		else if (link.crossOrigin === "anonymous") fetchOpts.credentials = "omit";
		else fetchOpts.credentials = "same-origin";
		return fetchOpts;
	}
	function processPreload(link) {
		if (link.ep) return;
		link.ep = true;
		const fetchOpts = getFetchOpts(link);
		fetch(link.href, fetchOpts);
	}
})();
// src/data/defaultPhotos.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_client = /* @__PURE__ */ __toESM(require_client(), 1);
function resolveMediaUrl(file) {
	const rel = `media/${file}`;
	if (typeof window !== "undefined" && typeof document !== "undefined") return new URL(rel, document.baseURI).href;
	return `./${rel}`;
}
var DEFAULT_PHOTOS = [
	{
		id: 1,
		filename: "1.jpg",
		defaultUrl: resolveMediaUrl("01.jpg"),
		caption: "黑白胶片里的搞怪瞬间",
		subtitle: "NO.01 · 默契抓拍"
	},
	{
		id: 2,
		filename: "2.jpg",
		defaultUrl: resolveMediaUrl("02.jpg"),
		caption: "冬夜炭火与温暖烟火气",
		subtitle: "NO.02 · 围炉时光"
	},
	{
		id: 3,
		filename: "4.jpg",
		defaultUrl: resolveMediaUrl("03.jpg"),
		caption: "涂抹出紫红与绿的原野",
		subtitle: "NO.03 · 共同画作"
	},
	{
		id: 4,
		filename: "5.jpg",
		defaultUrl: resolveMediaUrl("04.jpg"),
		caption: "夜色里安静生长的小树",
		subtitle: "NO.04 · 河畔微光"
	},
	{
		id: 5,
		filename: "6.jpg",
		defaultUrl: resolveMediaUrl("05.jpg"),
		caption: "一束温柔的粉白花束",
		subtitle: "NO.05 · 浪漫心意"
	},
	{
		id: 6,
		filename: "7.jpg",
		defaultUrl: resolveMediaUrl("06.jpg"),
		caption: "睡颜是最安静的风景",
		subtitle: "NO.06 · 安心一刻"
	},
	{
		id: 7,
		filename: "8.jpg",
		defaultUrl: resolveMediaUrl("07.jpg"),
		caption: "金色鱼群与灿烂笑脸",
		subtitle: "NO.07 · 流光之夜"
	},
	{
		id: 8,
		filename: "9.jpg",
		defaultUrl: resolveMediaUrl("08.jpg"),
		caption: "在辽阔草原张开双臂",
		subtitle: "NO.08 · 草原微风"
	},
	{
		id: 9,
		filename: "10.jpg",
		defaultUrl: resolveMediaUrl("09.jpg"),
		caption: "橙色外套与草垛奇遇",
		subtitle: "NO.09 · 玩心瞬间"
	},
	{
		id: 10,
		filename: "11.jpg",
		defaultUrl: resolveMediaUrl("10.jpg"),
		caption: "海风吹乱头发也值得记录",
		subtitle: "NO.10 · 北冰洋岸边"
	},
	{
		id: 11,
		filename: "12.jpg",
		defaultUrl: resolveMediaUrl("11.jpg"),
		caption: "一起在旷野策马举手",
		subtitle: "NO.11 · 自由草原"
	},
	{
		id: 12,
		filename: "13.jpg",
		defaultUrl: resolveMediaUrl("12.jpg"),
		caption: "68°58'N 摩尔曼斯克雨天",
		subtitle: "NO.12 · 北极圈坐标"
	},
	{
		id: 13,
		filename: "14.jpg",
		defaultUrl: resolveMediaUrl("13.jpg"),
		caption: "把整片绿色极光握在手心",
		subtitle: "NO.13 · 欧若拉之夜"
	}
];
// src/utils/storage.ts
var STORAGE_KEY_CAPTIONS = "galaxy_xmas_captions_v2";
var STORAGE_KEY_LAYOUT = "galaxy_xmas_layout_v1";
var STORAGE_KEY_ENDING_LETTER = "galaxy_xmas_ending_letter_v1";
var PHOTO_KEY_PREFIX = "v2_";
var DB_NAME = "galaxy_xmas_media_v1";
var STORE_PHOTOS = "photos";
var STORE_AUDIO = "audio";
function openDB() {
	if (typeof indexedDB === "undefined") return Promise.resolve(null);
	return new Promise((resolve) => {
		const req = indexedDB.open(DB_NAME, 1);
		req.onupgradeneeded = () => {
			const db = req.result;
			if (!db.objectStoreNames.contains(STORE_PHOTOS)) db.createObjectStore(STORE_PHOTOS);
			if (!db.objectStoreNames.contains(STORE_AUDIO)) db.createObjectStore(STORE_AUDIO);
		};
		req.onsuccess = () => resolve(req.result);
		req.onerror = () => resolve(null);
	});
}
function loadSavedCaptions() {
	try {
		const raw = localStorage.getItem(STORAGE_KEY_CAPTIONS);
		if (!raw) return {};
		return JSON.parse(raw);
	} catch {
		return {};
	}
}
function saveCaptions(photos) {
	try {
		const map = {};
		for (const p of photos) map[p.id] = {
			caption: p.caption,
			subtitle: p.subtitle
		};
		localStorage.setItem(STORAGE_KEY_CAPTIONS, JSON.stringify(map));
	} catch {}
}
async function saveCustomPhoto(id, dataUrl) {
	const db = await openDB();
	if (!db) return;
	return new Promise((resolve) => {
		const tx = db.transaction(STORE_PHOTOS, "readwrite");
		tx.objectStore(STORE_PHOTOS).put(dataUrl, `${PHOTO_KEY_PREFIX}${id}`);
		tx.oncomplete = () => resolve();
		tx.onerror = () => resolve();
	});
}
async function loadCustomPhotos() {
	const db = await openDB();
	if (!db) return {};
	return new Promise((resolve) => {
		const store = db.transaction(STORE_PHOTOS, "readonly").objectStore(STORE_PHOTOS);
		const out = {};
		const req = store.openCursor();
		req.onsuccess = () => {
			const cursor = req.result;
			if (cursor) {
				const keyStr = String(cursor.key);
				if (keyStr.startsWith(PHOTO_KEY_PREFIX)) {
					const id = Number(keyStr.slice(3));
					if (typeof cursor.value === "string" && !Number.isNaN(id)) out[id] = cursor.value;
				}
				cursor.continue();
			} else resolve(out);
		};
		req.onerror = () => resolve(out);
	});
}
async function clearCustomPhoto(id) {
	const db = await openDB();
	if (!db) return;
	return new Promise((resolve) => {
		const tx = db.transaction(STORE_PHOTOS, "readwrite");
		tx.objectStore(STORE_PHOTOS).delete(`${PHOTO_KEY_PREFIX}${id}`);
		tx.oncomplete = () => resolve();
		tx.onerror = () => resolve();
	});
}
async function clearAllCustomMedia() {
	try {
		localStorage.removeItem(STORAGE_KEY_CAPTIONS);
	} catch {}
	const db = await openDB();
	if (!db) return;
	return new Promise((resolve) => {
		const tx = db.transaction(STORE_PHOTOS, "readwrite");
		tx.objectStore(STORE_PHOTOS).clear();
		tx.oncomplete = () => resolve();
		tx.onerror = () => resolve();
	});
}
async function saveCustomAudio(name, blob) {
	const db = await openDB();
	if (!db) return;
	return new Promise((resolve) => {
		const tx = db.transaction(STORE_AUDIO, "readwrite");
		tx.objectStore(STORE_AUDIO).put({
			name,
			blob
		}, "custom_bgm");
		tx.oncomplete = () => resolve();
		tx.onerror = () => resolve();
	});
}
async function loadCustomAudio() {
	const db = await openDB();
	if (!db) return null;
	return new Promise((resolve) => {
		const req = db.transaction(STORE_AUDIO, "readonly").objectStore(STORE_AUDIO).get("custom_bgm");
		req.onsuccess = () => {
			const val = req.result;
			if (val && val.blob instanceof Blob && typeof val.name === "string") resolve(val);
			else resolve(null);
		};
		req.onerror = () => resolve(null);
	});
}
async function clearCustomAudio() {
	const db = await openDB();
	if (!db) return;
	return new Promise((resolve) => {
		const tx = db.transaction(STORE_AUDIO, "readwrite");
		tx.objectStore(STORE_AUDIO).delete("custom_bgm");
		tx.oncomplete = () => resolve();
		tx.onerror = () => resolve();
	});
}
async function hydrateInitialPhotos() {
	const captions = loadSavedCaptions();
	const customPhotos = await loadCustomPhotos();
	return DEFAULT_PHOTOS.map((item) => ({
		...item,
		customUrl: customPhotos[item.id] ?? null,
		caption: captions[item.id]?.caption ?? item.caption,
		subtitle: captions[item.id]?.subtitle ?? item.subtitle
	}));
}
var DEFAULT_TREE_OFFSET = {
	x: 0,
	y: 0,
	z: 0
};
var DEFAULT_TITLE_PLACEMENT = {
	text: "星河圣诞树",
	x: 28,
	y: 24
};
function loadSavedLayout() {
	try {
		const raw = localStorage.getItem(STORAGE_KEY_LAYOUT);
		if (!raw) return {
			treeOffset: DEFAULT_TREE_OFFSET,
			titlePlacement: DEFAULT_TITLE_PLACEMENT
		};
		const parsed = JSON.parse(raw);
		return {
			treeOffset: {
				x: Number.isFinite(parsed.treeOffset?.x) ? parsed.treeOffset.x : 0,
				y: Number.isFinite(parsed.treeOffset?.y) ? parsed.treeOffset.y : 0,
				z: Number.isFinite(parsed.treeOffset?.z) ? parsed.treeOffset.z : 0
			},
			titlePlacement: {
				text: typeof parsed.titlePlacement?.text === "string" && parsed.titlePlacement.text.trim() ? parsed.titlePlacement.text : DEFAULT_TITLE_PLACEMENT.text,
				x: Number.isFinite(parsed.titlePlacement?.x) ? parsed.titlePlacement.x : DEFAULT_TITLE_PLACEMENT.x,
				y: Number.isFinite(parsed.titlePlacement?.y) ? parsed.titlePlacement.y : DEFAULT_TITLE_PLACEMENT.y
			}
		};
	} catch {
		return {
			treeOffset: DEFAULT_TREE_OFFSET,
			titlePlacement: DEFAULT_TITLE_PLACEMENT
		};
	}
}
function saveLayout(treeOffset, titlePlacement) {
	try {
		localStorage.setItem(STORAGE_KEY_LAYOUT, JSON.stringify({
			treeOffset,
			titlePlacement
		}));
	} catch {}
}
var DEFAULT_ENDING_LETTER = {
	salutation: "亲爱的 Annie：",
	body: "翻看完这一张张照片，好像又和你一起走过了一遍那些闪闪发光的日子。\n\n从炭火微暖的冬夜，到风吹过的辽阔草原，再到摩尔曼斯克雨天与手心里的绿色极光——只要身边有你，连普通的每一天都值得被郑重收藏。\n\n点击「编辑文字」，可以把这段话换成你最想说的心里话。愿新的一年，我们继续一起去看更多风景，圣诞快乐！",
	signature: "永远有我在",
	dateText: "2026 · 圣诞夜"
};
function loadEndingLetter() {
	try {
		const raw = localStorage.getItem(STORAGE_KEY_ENDING_LETTER);
		if (!raw) return DEFAULT_ENDING_LETTER;
		const parsed = JSON.parse(raw);
		return {
			salutation: typeof parsed.salutation === "string" ? parsed.salutation : DEFAULT_ENDING_LETTER.salutation,
			body: typeof parsed.body === "string" ? parsed.body : DEFAULT_ENDING_LETTER.body,
			signature: typeof parsed.signature === "string" ? parsed.signature : DEFAULT_ENDING_LETTER.signature,
			dateText: typeof parsed.dateText === "string" ? parsed.dateText : DEFAULT_ENDING_LETTER.dateText
		};
	} catch {
		return DEFAULT_ENDING_LETTER;
	}
}
function saveEndingLetter(content) {
	try {
		localStorage.setItem(STORAGE_KEY_ENDING_LETTER, JSON.stringify(content));
	} catch {}
}
// src/audio/christmasAudio.ts
/**
* Dual-mode background music engine:
* 1) Default track: user-uploaded MP3 (/assets/aistudio/____-_____b4b981ac.mp3, 《有我呢》 · 郭一凡)
*    played via HTML5 <audio> with seamless looping.
* 2) Custom uploaded audio file (MP3/WAV/M4A/OGG) replacing the default track.
* 3) Graceful Web Audio chime fallback only if the MP3 ever fails to load/decode.
*/
var DEFAULT_BGM_URL = typeof window !== "undefined" && typeof document !== "undefined" ? new URL("media/bgm.mp3", document.baseURI).href : `./media/bgm.mp3`;
var NOTE_HZ = {
	C3: 130.81,
	D3: 146.83,
	E3: 164.81,
	F3: 174.61,
	G3: 196,
	A3: 220,
	B3: 246.94,
	C4: 261.63,
	D4: 293.66,
	E4: 329.63,
	F4: 349.23,
	G4: 392,
	A4: 440,
	B4: 493.88,
	C5: 523.25,
	D5: 587.33,
	E5: 659.25,
	F5: 698.46,
	G5: 783.99,
	A5: 880
};
var FALLBACK_BARS = [
	{
		pad: [
			"C3",
			"G3",
			"E4"
		],
		arp: [
			"C4",
			"G4",
			"C5",
			"G4"
		],
		melody: [
			{
				note: "E5",
				beat: 0,
				dur: 1.5
			},
			{
				note: "D5",
				beat: 1.5,
				dur: .5
			},
			{
				note: "C5",
				beat: 2,
				dur: 1.8
			}
		]
	},
	{
		pad: [
			"B3",
			"G3",
			"D4"
		],
		arp: [
			"G3",
			"D4",
			"G4",
			"B4"
		],
		melody: [
			{
				note: "D5",
				beat: 0,
				dur: 1.2
			},
			{
				note: "G4",
				beat: 1.5,
				dur: 1.2
			},
			{
				note: "B4",
				beat: 3,
				dur: 1
			}
		]
	},
	{
		pad: [
			"A3",
			"E3",
			"C4"
		],
		arp: [
			"A3",
			"E4",
			"A4",
			"C5"
		],
		melody: [
			{
				note: "C5",
				beat: 0,
				dur: 1.5
			},
			{
				note: "B4",
				beat: 1.5,
				dur: .5
			},
			{
				note: "A4",
				beat: 2,
				dur: 1.9
			}
		]
	},
	{
		pad: [
			"F3",
			"C4",
			"A3"
		],
		arp: [
			"F3",
			"C4",
			"F4",
			"A4"
		],
		melody: [
			{
				note: "A4",
				beat: 0,
				dur: 1.2
			},
			{
				note: "C5",
				beat: 1.5,
				dur: 1
			},
			{
				note: "D5",
				beat: 2.5,
				dur: 1.4
			}
		]
	}
];
var BackgroundMusicEngine = class {
	constructor(defaultUrl = DEFAULT_BGM_URL) {
		this.ctx = null;
		this.masterGain = null;
		this.activeUrl = DEFAULT_BGM_URL;
		this.fallbackActive = false;
		this.timerId = null;
		this.barIdx = 0;
		this.playing = false;
		this.volume = .65;
		this.muted = false;
		this.handleAudioError = () => {
			if (this.activeUrl === DEFAULT_BGM_URL && !this.fallbackActive) {
				this.fallbackActive = true;
				if (this.playing) this.playFallbackSynth();
			}
		};
		this.activeUrl = defaultUrl;
		this.audioEl = new Audio();
		this.audioEl.loop = true;
		this.audioEl.preload = "metadata";
		this.audioEl.src = defaultUrl;
		this.audioEl.volume = this.volume;
		this.audioEl.addEventListener("error", this.handleAudioError);
	}
	ensureContext() {
		if (!this.ctx) {
			const AudioCtx = window.AudioContext || window.webkitAudioContext;
			this.ctx = new AudioCtx();
			this.masterGain = this.ctx.createGain();
			this.masterGain.gain.value = this.muted ? 0 : this.volume;
			this.masterGain.connect(this.ctx.destination);
		}
	}
	setVolume(v) {
		this.volume = Math.max(0, Math.min(1, v));
		if (this.masterGain && this.ctx) this.masterGain.gain.setTargetAtTime(this.muted ? 0 : this.volume, this.ctx.currentTime, .08);
		this.audioEl.volume = this.muted ? 0 : this.volume;
	}
	setMuted(m) {
		this.muted = m;
		this.setVolume(this.volume);
	}
	setCustomTrack(blobUrl) {
		const wasPlaying = this.playing;
		this.stopSynth();
		this.fallbackActive = false;
		this.audioEl.pause();
		this.activeUrl = blobUrl || DEFAULT_BGM_URL;
		this.audioEl.src = this.activeUrl;
		this.audioEl.currentTime = 0;
		this.audioEl.volume = this.muted ? 0 : this.volume;
		this.audioEl.load();
		if (wasPlaying) this.play();
	}
	async play() {
		this.playing = true;
		if (!this.fallbackActive) try {
			this.audioEl.volume = this.muted ? 0 : this.volume;
			await this.audioEl.play();
			return true;
		} catch (err) {
			if (err instanceof DOMException && (err.name === "NotAllowedError" || err.name === "AbortError")) {
				this.playing = false;
				return false;
			}
			this.fallbackActive = true;
		}
		return this.playFallbackSynth();
	}
	async playFallbackSynth() {
		try {
			this.ensureContext();
			if (this.ctx && this.ctx.state === "suspended") await this.ctx.resume();
			if (this.ctx && this.ctx.state !== "running") {
				this.playing = false;
				return false;
			}
			this.startSynth();
			return true;
		} catch {
			this.playing = false;
			return false;
		}
	}
	pause() {
		this.playing = false;
		this.stopSynth();
		this.audioEl.pause();
	}
	startSynth() {
		if (this.timerId !== null) return;
		const barDurationMs = 3600;
		const scheduleBar = () => {
			if (!this.playing || !this.ctx || !this.masterGain) return;
			const now = this.ctx.currentTime + .05;
			const bar = FALLBACK_BARS[this.barIdx % FALLBACK_BARS.length];
			this.barIdx += 1;
			const beatSec = barDurationMs / 1e3 / 4;
			for (const n of bar.pad) {
				const freq = NOTE_HZ[n];
				if (freq) this.playPadNote(freq, now, beatSec * 4.1);
			}
			bar.arp.forEach((n, idx) => {
				const freq = NOTE_HZ[n];
				if (freq) this.playChimeNote(freq, now + idx * beatSec, beatSec * 2.2, .055);
			});
			for (const ev of bar.melody) {
				const freq = NOTE_HZ[ev.note];
				if (freq) this.playChimeNote(freq, now + ev.beat * beatSec, ev.dur * beatSec * 1.4, .11);
			}
		};
		scheduleBar();
		this.timerId = window.setInterval(scheduleBar, barDurationMs);
	}
	stopSynth() {
		if (this.timerId !== null) {
			window.clearInterval(this.timerId);
			this.timerId = null;
		}
	}
	playPadNote(freq, start, dur) {
		if (!this.ctx || !this.masterGain) return;
		const osc = this.ctx.createOscillator();
		const filter = this.ctx.createBiquadFilter();
		const gain = this.ctx.createGain();
		osc.type = "sine";
		osc.frequency.value = freq;
		filter.type = "lowpass";
		filter.frequency.value = 920;
		gain.gain.setValueAtTime(1e-4, start);
		gain.gain.exponentialRampToValueAtTime(.038, start + .85);
		gain.gain.exponentialRampToValueAtTime(1e-4, start + dur);
		osc.connect(filter);
		filter.connect(gain);
		gain.connect(this.masterGain);
		osc.start(start);
		osc.stop(start + dur + .08);
	}
	playChimeNote(freq, start, dur, peak) {
		if (!this.ctx || !this.masterGain) return;
		const osc1 = this.ctx.createOscillator();
		const osc2 = this.ctx.createOscillator();
		const gain = this.ctx.createGain();
		osc1.type = "sine";
		osc1.frequency.value = freq;
		osc2.type = "triangle";
		osc2.frequency.value = freq * 2;
		const overtoneGain = this.ctx.createGain();
		overtoneGain.gain.value = .16;
		gain.gain.setValueAtTime(1e-4, start);
		gain.gain.exponentialRampToValueAtTime(peak, start + .025);
		gain.gain.exponentialRampToValueAtTime(peak * .42, start + .35);
		gain.gain.exponentialRampToValueAtTime(1e-4, start + dur);
		osc1.connect(gain);
		osc2.connect(overtoneGain);
		overtoneGain.connect(gain);
		gain.connect(this.masterGain);
		osc1.start(start);
		osc2.start(start);
		osc1.stop(start + dur + .08);
		osc2.stop(start + dur + .08);
	}
	dispose() {
		this.pause();
		this.audioEl.removeEventListener("error", this.handleAudioError);
		this.audioEl.src = "";
		if (this.ctx) {
			this.ctx.close();
			this.ctx = null;
		}
	}
};
// src/hooks/useHandGesture.ts
var HAND_CONNECTIONS = [
	[0, 1],
	[1, 2],
	[2, 3],
	[3, 4],
	[0, 5],
	[5, 6],
	[6, 7],
	[7, 8],
	[5, 9],
	[9, 10],
	[10, 11],
	[11, 12],
	[9, 13],
	[13, 14],
	[14, 15],
	[15, 16],
	[13, 17],
	[17, 18],
	[18, 19],
	[19, 20],
	[0, 17]
];
function dist2D(a, b) {
	return Math.hypot(a.x - b.x, a.y - b.y);
}
function classifyGesture(landmarks) {
	const wrist = landmarks[0];
	const thumbTip = landmarks[4];
	const indexTip = landmarks[8];
	const indexMcp = landmarks[5];
	const middleTip = landmarks[12];
	const middleMcp = landmarks[9];
	const ringTip = landmarks[16];
	const ringMcp = landmarks[13];
	const pinkyTip = landmarks[20];
	const pinkyMcp = landmarks[17];
	const palmSize = Math.max(.08, dist2D(wrist, middleMcp));
	const pinchDist = dist2D(thumbTip, indexTip) / palmSize;
	const middleExtended = dist2D(wrist, middleTip) > dist2D(wrist, middleMcp) * 1.18;
	const ringExtended = dist2D(wrist, ringTip) > dist2D(wrist, ringMcp) * 1.15;
	const pinkyExtended = dist2D(wrist, pinkyTip) > dist2D(wrist, pinkyMcp) * 1.12;
	const indexExtended = dist2D(wrist, indexTip) > dist2D(wrist, indexMcp) * 1.18;
	if (pinchDist < .36) return "pinch";
	const extendedCount = (indexExtended ? 1 : 0) + (middleExtended ? 1 : 0) + (ringExtended ? 1 : 0) + (pinkyExtended ? 1 : 0);
	if (extendedCount >= 4 && dist2D(thumbTip, indexMcp) > palmSize * .52) return "open_palm";
	if (extendedCount === 0) return "closed_fist";
	return "none";
}
function useHandGesture({ onModeGesture, onPinchToggle }) {
	const videoRef = import_react.useRef(null);
	const overlayRef = import_react.useRef(null);
	const landmarkerRef = import_react.useRef(null);
	const streamRef = import_react.useRef(null);
	const rafRef = import_react.useRef(0);
	const lastGestureRef = import_react.useRef("none");
	const pinchCooldownRef = import_react.useRef(0);
	const lastVideoTimeRef = import_react.useRef(-1);
	const callbacksRef = import_react.useRef({
		onModeGesture,
		onPinchToggle
	});
	import_react.useEffect(() => {
		callbacksRef.current = {
			onModeGesture,
			onPinchToggle
		};
	}, [onModeGesture, onPinchToggle]);
	const [state, setState] = import_react.useState({
		active: false,
		loading: false,
		error: null,
		gesture: "none",
		handDetected: false,
		palmX: 0,
		palmY: 0
	});
	const stopCamera = import_react.useCallback(() => {
		if (rafRef.current) {
			cancelAnimationFrame(rafRef.current);
			rafRef.current = 0;
		}
		if (streamRef.current) {
			streamRef.current.getTracks().forEach((t) => t.stop());
			streamRef.current = null;
		}
		if (videoRef.current) videoRef.current.srcObject = null;
		setState({
			active: false,
			loading: false,
			error: null,
			gesture: "none",
			handDetected: false,
			palmX: 0,
			palmY: 0
		});
	}, []);
	const drawLandmarks = (landmarks) => {
		const canvas = overlayRef.current;
		if (!canvas) return;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		ctx.clearRect(0, 0, canvas.width, canvas.height);
		if (!landmarks) return;
		ctx.strokeStyle = "rgba(232, 207, 155, 0.8)";
		ctx.lineWidth = 2;
		for (const [a, b] of HAND_CONNECTIONS) {
			const p1 = landmarks[a];
			const p2 = landmarks[b];
			ctx.beginPath();
			ctx.moveTo((1 - p1.x) * canvas.width, p1.y * canvas.height);
			ctx.lineTo((1 - p2.x) * canvas.width, p2.y * canvas.height);
			ctx.stroke();
		}
		ctx.fillStyle = "#5ad9a0";
		for (let i = 0; i < landmarks.length; i++) {
			const p = landmarks[i];
			const r = i === 4 || i === 8 ? 4.2 : 2.6;
			ctx.beginPath();
			ctx.arc((1 - p.x) * canvas.width, p.y * canvas.height, r, 0, Math.PI * 2);
			ctx.fill();
		}
	};
	const startCamera = import_react.useCallback(async () => {
		if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
			setState((prev) => ({
				...prev,
				active: false,
				loading: false,
				error: "当前浏览器不支持摄像头访问，请使用新版 Chrome / Edge / Safari。"
			}));
			return;
		}
		setState((prev) => ({
			...prev,
			loading: true,
			error: null
		}));
		try {
			const stream = await navigator.mediaDevices.getUserMedia({
				video: {
					facingMode: "user",
					width: { ideal: 320 },
					height: { ideal: 240 }
				},
				audio: false
			});
			streamRef.current = stream;
			const video = videoRef.current;
			if (video) {
				video.srcObject = stream;
				await video.play();
			}
			if (!landmarkerRef.current) {
				const vision = await Zo.forVisionTasks("https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.22-rc.20250304/wasm");
				landmarkerRef.current = await Pc.createFromOptions(vision, {
					baseOptions: {
						modelAssetPath: "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task",
						delegate: "GPU"
					},
					runningMode: "VIDEO",
					numHands: 1
				});
			}
			setState((prev) => ({
				...prev,
				active: true,
				loading: false,
				error: null
			}));
			const detectLoop = () => {
				const vid = videoRef.current;
				const lm = landmarkerRef.current;
				if (!vid || !lm || !streamRef.current) return;
				if (vid.readyState >= 2 && vid.currentTime !== lastVideoTimeRef.current) {
					lastVideoTimeRef.current = vid.currentTime;
					const nowMs = performance.now();
					try {
						const results = lm.detectForVideo(vid, nowMs);
						if (results.landmarks && results.landmarks.length > 0) {
							const pts = results.landmarks[0];
							drawLandmarks(pts);
							const gesture = classifyGesture(pts);
							const palmCenter = pts[9];
							const palmX = (.5 - palmCenter.x) * 2;
							const palmY = (palmCenter.y - .5) * 2;
							if (gesture === "open_palm" && lastGestureRef.current !== "open_palm") callbacksRef.current.onModeGesture("scattered");
							else if (gesture === "closed_fist" && lastGestureRef.current !== "closed_fist") callbacksRef.current.onModeGesture("tree");
							else if (gesture === "pinch" && lastGestureRef.current !== "pinch" && nowMs > pinchCooldownRef.current) {
								pinchCooldownRef.current = nowMs + 1100;
								callbacksRef.current.onPinchToggle();
							}
							lastGestureRef.current = gesture;
							setState((prev) => ({
								...prev,
								handDetected: true,
								gesture,
								palmX,
								palmY
							}));
						} else {
							drawLandmarks(null);
							lastGestureRef.current = "none";
							setState((prev) => prev.handDetected ? {
								...prev,
								handDetected: false,
								gesture: "none"
							} : prev);
						}
					} catch {}
				}
				rafRef.current = requestAnimationFrame(detectLoop);
			};
			rafRef.current = requestAnimationFrame(detectLoop);
		} catch (err) {
			stopCamera();
			let message = "无法启动摄像头或加载手势识别模型，请稍后重试。";
			if (err instanceof DOMException) {
				if (err.name === "NotAllowedError" || err.name === "PermissionDeniedError") message = "摄像头权限被拒绝，请在浏览器地址栏允许访问后重试。";
				else if (err.name === "NotFoundError" || err.name === "DevicesNotFoundError") message = "未检测到可用的前置摄像头设备。";
				else if (err.name === "NotReadableError") message = "摄像头正被其他应用占用，请关闭后重试。";
			}
			setState({
				active: false,
				loading: false,
				error: message,
				gesture: "none",
				handDetected: false,
				palmX: 0,
				palmY: 0
			});
		}
	}, [stopCamera]);
	const clearError = import_react.useCallback(() => {
		setState((prev) => ({
			...prev,
			error: null
		}));
	}, []);
	import_react.useEffect(() => {
		return () => {
			stopCamera();
			if (landmarkerRef.current) {
				landmarkerRef.current.close();
				landmarkerRef.current = null;
			}
		};
	}, [stopCamera]);
	return {
		handState: state,
		videoRef,
		overlayRef,
		startCamera,
		stopCamera,
		clearError
	};
}
// src/utils/webgl.ts
var isSoftwareWebGL = (() => {
	if (typeof document === "undefined") return false;
	try {
		const canvas = document.createElement("canvas");
		const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
		if (!gl) return true;
		const ext = gl.getExtension("WEBGL_debug_renderer_info");
		const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
		const gpu = String(gl.getParameter(param) || "");
		gl.getExtension("WEBGL_lose_context")?.loseContext();
		return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
	} catch {
		return false;
	}
})();
// src/components/scene/treeData.ts
function createRng$1(seed = 20251225) {
	let s = seed >>> 0;
	return () => {
		s = s * 1664525 + 0x3c6ef35f >>> 0;
		return s / 4294967296;
	};
}
var TREE_BOTTOM_Y = -2.45;
var TREE_TOP_Y = 4.35;
var TREE_HEIGHT = 6.8;
var TREE_BASE_RADIUS = 2.85;
var FLOOR_Y = -2.55;
function generateTreeParticles(count = 6800) {
	const rng = createRng$1(420125);
	const treePositions = new Float32Array(count * 3);
	const scatterPositions = new Float32Array(count * 3);
	const colors = new Float32Array(count * 3);
	const sizes = new Float32Array(count);
	const phases = new Float32Array(count);
	const twinkleSpeeds = new Float32Array(count);
	const palette = {
		deepPine: new Color("#09422c"),
		emerald: new Color("#107950"),
		jade: new Color("#1fa370"),
		brightEmerald: new Color("#44c98e"),
		champagne: new Color("#f0d494"),
		warmGold: new Color("#ffcb57"),
		ivoryGlow: new Color("#fff1cc")
	};
	const tmpColor = new Color();
	const tiers = 7;
	for (let i = 0; i < count; i++) {
		const i3 = i * 3;
		const u = rng();
		const tHeight = Math.pow(u, .72);
		const yBase = TREE_BOTTOM_Y + tHeight * TREE_HEIGHT;
		const tierPos = tHeight * tiers;
		const tierFlare = 1 + (1 - (tierPos - Math.floor(tierPos))) * .24;
		const coneRadius = (1 - Math.pow(tHeight, .92)) * TREE_BASE_RADIUS * tierFlare;
		const layerChoice = rng();
		let radialFactor;
		let isGoldTip = false;
		let isInnerFill = false;
		if (layerChoice < .22) {
			radialFactor = .25 + rng() * .52;
			isInnerFill = true;
		} else if (layerChoice < .8) radialFactor = .68 + rng() * .34;
		else {
			radialFactor = .94 + rng() * .14;
			isGoldTip = true;
		}
		const angle = rng() * Math.PI * 2;
		const lobeCount = Math.max(5, Math.round(12 - tHeight * 6));
		const lobeOffset = Math.floor(tierPos) * .7;
		const lobeWave = .88 + .14 * Math.sin(angle * lobeCount + lobeOffset);
		const r = Math.max(.06, coneRadius * radialFactor * lobeWave);
		const droop = -Math.pow(radialFactor, 1.8) * .26 * (1 - tHeight * .65);
		const tx = Math.cos(angle) * r;
		const ty = yBase + droop + (rng() - .5) * .14;
		const tz = Math.sin(angle) * r;
		treePositions[i3] = tx;
		treePositions[i3 + 1] = ty;
		treePositions[i3 + 2] = tz;
		if (rng() < .58) {
			const sr = 5.2 + Math.pow(rng(), .7) * 8;
			const theta = rng() * Math.PI * 2;
			const phi = Math.acos(2 * rng() - 1);
			scatterPositions[i3] = sr * Math.sin(phi) * Math.cos(theta);
			scatterPositions[i3 + 1] = sr * Math.cos(phi) * .78 + .8;
			scatterPositions[i3 + 2] = sr * Math.sin(phi) * Math.sin(theta);
		} else {
			const sr = 4.5 + rng() * 9.5;
			const theta = rng() * Math.PI * 2;
			const ySpread = (rng() - .5) * 2.8;
			const tilt = .24;
			const rx = Math.cos(theta) * sr;
			const rz = Math.sin(theta) * sr;
			scatterPositions[i3] = rx;
			scatterPositions[i3 + 1] = ySpread + rz * Math.sin(tilt) + .8;
			scatterPositions[i3 + 2] = rz * Math.cos(tilt);
		}
		if (isGoldTip) {
			if (rng() < .5) tmpColor.copy(palette.champagne).lerp(palette.warmGold, rng());
			else tmpColor.copy(palette.warmGold).lerp(palette.ivoryGlow, rng() * .75);
			sizes[i] = .14 + rng() * .2;
		} else if (isInnerFill) {
			tmpColor.copy(palette.deepPine).lerp(palette.emerald, rng() * .75);
			sizes[i] = .12 + rng() * .12;
		} else {
			const eMix = rng();
			if (eMix < .16) {
				tmpColor.copy(palette.champagne).lerp(palette.brightEmerald, rng() * .45);
				sizes[i] = .11 + rng() * .16;
			} else if (eMix < .55) {
				tmpColor.copy(palette.emerald).lerp(palette.jade, rng());
				sizes[i] = .09 + rng() * .13;
			} else {
				tmpColor.copy(palette.deepPine).lerp(palette.brightEmerald, rng() * .68);
				sizes[i] = .08 + rng() * .12;
			}
		}
		colors[i3] = tmpColor.r;
		colors[i3 + 1] = tmpColor.g;
		colors[i3 + 2] = tmpColor.b;
		phases[i] = rng() * Math.PI * 2;
		twinkleSpeeds[i] = 1.2 + rng() * 2.8;
	}
	return {
		count,
		treePositions,
		scatterPositions,
		colors,
		sizes,
		phases,
		twinkleSpeeds
	};
}
function generateSpiralGarland(turns = 4.6, phaseOffset = 0, bulbCount = 150, radiusPad = .16, seed = 777) {
	const rng = createRng$1(seed);
	const curvePoints = [];
	const segments = 220;
	for (let i = 0; i <= segments; i++) {
		const t = i / segments;
		const y = -2.3000000000000003 + t * 6.45;
		const angle = phaseOffset + t * Math.PI * 2 * turns;
		const baseR = (1 - Math.pow(t, .9)) * TREE_BASE_RADIUS + radiusPad;
		const scallop = .97 + .04 * Math.sin(angle * 4);
		const r = Math.max(.14, baseR * scallop);
		curvePoints.push(new Vector3(Math.cos(angle) * r, y, Math.sin(angle) * r));
	}
	const curve = new CatmullRomCurve3(curvePoints);
	const bulbTreePositions = [];
	const bulbScatterPositions = [];
	const bulbPhases = [];
	const bulbColors = [];
	const warmPalette = [
		new Color("#fff0bd"),
		new Color("#ffd373"),
		new Color("#ffbe55"),
		new Color("#ffe5aa")
	];
	for (let i = 0; i < bulbCount; i++) {
		const t = (i + rng() * .4) / bulbCount;
		const clampedT = Math.min(.995, Math.max(.005, t));
		const p = curve.getPoint(clampedT);
		const jitterAngle = rng() * Math.PI * 2;
		const jitterR = .02 + rng() * .05;
		p.x += Math.cos(jitterAngle) * jitterR;
		p.y += (rng() - .5) * .06;
		p.z += Math.sin(jitterAngle) * jitterR;
		bulbTreePositions.push(p);
		const sr = 4.6 + rng() * 6.5;
		const theta = rng() * Math.PI * 2;
		const phi = Math.acos(2 * rng() - 1);
		bulbScatterPositions.push(new Vector3(sr * Math.sin(phi) * Math.cos(theta), sr * Math.cos(phi) * .72 + 1, sr * Math.sin(phi) * Math.sin(theta)));
		bulbPhases.push(rng() * Math.PI * 2);
		bulbColors.push(warmPalette[Math.floor(rng() * warmPalette.length)].clone());
	}
	return {
		curvePoints,
		bulbTreePositions,
		bulbScatterPositions,
		bulbPhases,
		bulbColors
	};
}
function generateOrnaments(count = 72) {
	const rng = createRng$1(9931);
	const items = [];
	const finishes = [
		{
			color: "#e6c06c",
			roughness: .16,
			metalness: .94
		},
		{
			color: "#b88b3b",
			roughness: .28,
			metalness: .88
		},
		{
			color: "#9e2632",
			roughness: .2,
			metalness: .82
		},
		{
			color: "#1b6d4f",
			roughness: .22,
			metalness: .84
		},
		{
			color: "#f3e8d2",
			roughness: .18,
			metalness: .7
		}
	];
	const goldenAngle = Math.PI * (3 - Math.sqrt(5));
	for (let i = 0; i < count; i++) {
		const f = i / count;
		const tHeight = .06 + Math.pow(f, .82) * .84;
		const y = TREE_BOTTOM_Y + tHeight * TREE_HEIGHT;
		const angle = i * goldenAngle * 3 + rng() * .35;
		const baseR = (1 - Math.pow(tHeight, .92)) * TREE_BASE_RADIUS;
		const tierPos = tHeight * 7;
		const tierFlare = 1 + (1 - (tierPos - Math.floor(tierPos))) * .2;
		const r = Math.max(.25, baseR * tierFlare * (.86 + rng() * .14));
		const finish = finishes[Math.floor(rng() * finishes.length)];
		const sr = 4.4 + rng() * 5.8;
		const theta = rng() * Math.PI * 2;
		const phi = Math.acos(2 * rng() - 1);
		items.push({
			treePos: new Vector3(Math.cos(angle) * r, y - .12, Math.sin(angle) * r),
			scatterPos: new Vector3(sr * Math.sin(phi) * Math.cos(theta), sr * Math.cos(phi) * .65 + .9, sr * Math.sin(phi) * Math.sin(theta)),
			scale: .095 + rng() * .085 - tHeight * .03,
			color: finish.color,
			roughness: finish.roughness,
			metalness: finish.metalness,
			phase: rng() * Math.PI * 2
		});
	}
	return items;
}
function generateGiftBoxes() {
	const rng = createRng$1(1225);
	return [
		{
			angle: .35,
			dist: 2.35,
			w: .85,
			h: .62,
			d: .82,
			color: "#0c3b2b",
			ribbon: "#e2bd6d"
		},
		{
			angle: 1.05,
			dist: 2.75,
			w: .68,
			h: .88,
			d: .68,
			color: "#6b1c24",
			ribbon: "#f0d394"
		},
		{
			angle: 1.72,
			dist: 2.25,
			w: .92,
			h: .52,
			d: .72,
			color: "#1b4f3a",
			ribbon: "#d9ae52"
		},
		{
			angle: 2.45,
			dist: 2.65,
			w: .76,
			h: .72,
			d: .76,
			color: "#d8ccb8",
			ribbon: "#9e2833"
		},
		{
			angle: 3.12,
			dist: 2.15,
			w: .66,
			h: .5,
			d: .64,
			color: "#7c222b",
			ribbon: "#ebd08c"
		},
		{
			angle: 3.82,
			dist: 2.78,
			w: .95,
			h: .68,
			d: .78,
			color: "#0a3325",
			ribbon: "#e6c16c"
		},
		{
			angle: 4.55,
			dist: 2.35,
			w: .72,
			h: .8,
			d: .66,
			color: "#215741",
			ribbon: "#f2dfb0"
		},
		{
			angle: 5.2,
			dist: 2.68,
			w: .82,
			h: .56,
			d: .82,
			color: "#8f2934",
			ribbon: "#e7c473"
		},
		{
			angle: 5.85,
			dist: 2.28,
			w: .6,
			h: .48,
			d: .6,
			color: "#dfd3be",
			ribbon: "#124a35"
		}
	].map((s) => {
		const x = Math.cos(s.angle) * s.dist;
		const z = Math.sin(s.angle) * s.dist;
		const sr = 5 + rng() * 3.8;
		const sa = s.angle + (rng() - .5) * .4;
		return {
			position: new Vector3(x, FLOOR_Y, z),
			scatterPosition: new Vector3(Math.cos(sa) * sr, -1.3499999999999999 + rng() * 3.6, Math.sin(sa) * sr),
			rotationY: s.angle + .4 + (rng() - .5) * .7,
			width: s.w,
			height: s.h,
			depth: s.d,
			boxColor: s.color,
			ribbonColor: s.ribbon,
			phase: rng() * Math.PI * 2
		};
	});
}
function generatePolaroidAnchors(count = 16) {
	const rng = createRng$1(2026);
	const anchors = [];
	const turns = count > 12 ? 2.85 : 2.15;
	const startAngle = .25;
	const denom = Math.max(1, count - 1);
	for (let i = 0; i < count; i++) {
		const t = i / denom;
		const tHeight = count > 12 ? .11 + t * .7 : .14 + t * .68;
		const y = TREE_BOTTOM_Y + tHeight * TREE_HEIGHT;
		const angle = startAngle + t * Math.PI * 2 * turns;
		const treeR = (1 - Math.pow(tHeight, .9)) * TREE_BASE_RADIUS * 1.15 + .44;
		const x = Math.cos(angle) * treeR;
		const z = Math.sin(angle) * treeR;
		const outwardYaw = Math.atan2(x, z);
		const tiltZ = (rng() - .5) * .16;
		const slopeTiltX = -.14;
		const sAngle = i / Math.max(1, count) * Math.PI * 2;
		const sRadius = (count > 12 ? 5.9 : 5.4) + i % 2 * .85;
		const sY = .85 + Math.sin(sAngle * 2 + .5) * 1.55;
		const sx = Math.cos(sAngle) * sRadius;
		const sz = Math.sin(sAngle) * sRadius;
		const sYaw = Math.atan2(sx, sz);
		anchors.push({
			id: i + 1,
			treePos: new Vector3(x, y, z),
			treeRot: new Euler(slopeTiltX, outwardYaw, tiltZ, "YXZ"),
			scatterPos: new Vector3(sx, sY, sz),
			scatterRot: new Euler(0, sYaw, (rng() - .5) * .12, "YXZ"),
			swingPhase: rng() * Math.PI * 2,
			tiltZ
		});
	}
	return anchors;
}
// src/components/scene/TreeParticles.tsx
var import_jsx_runtime = require_jsx_runtime();
var TREE_VERT = `
  uniform float uMorph;
  uniform float uTime;
  uniform float uPixelRatio;

  attribute vec3 aScatterPos;
  attribute vec3 aColor;
  attribute float aSize;
  attribute float aPhase;
  attribute float aTwinkleSpeed;

  varying vec3 vColor;
  varying float vTwinkle;
  varying float vIsBright;

  void main() {
    // Cubic ease-in-out curve blended with per-particle stagger
    float stagger = fract(aPhase * 0.159155) * 0.25;
    float localMorph = clamp((uMorph - stagger * (1.0 - uMorph) + stagger * uMorph) * 1.15, 0.0, 1.0);
    // Use smooth global morph with subtle swirl offset during transition
    float t = uMorph * uMorph * (3.0 - 2.0 * uMorph);

    vec3 targetPos = mix(position, aScatterPos, t);

    // Organic swirl mid-transition
    float swirlAmt = sin(t * 3.14159265) * 1.35;
    float ang = swirlAmt * (0.4 + fract(aPhase) * 0.9);
    float cs = cos(ang);
    float sn = sin(ang);
    targetPos.xz = mat2(cs, -sn, sn, cs) * targetPos.xz;

    // Gentle living breathing & floating drift
    float floatAmp = mix(0.035, 0.16, t);
    targetPos.y += sin(uTime * 0.9 + aPhase) * floatAmp;
    targetPos.x += cos(uTime * 0.55 + aPhase * 1.3) * (floatAmp * 0.6);

    vec4 mvPosition = modelViewMatrix * vec4(targetPos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float twinkle = 0.72 + 0.28 * sin(uTime * aTwinkleSpeed + aPhase * 2.0);
    // Highlight golden sparkles brightly so bloom catches them
    float lum = dot(aColor, vec3(0.299, 0.587, 0.114));
    float isGold = smoothstep(0.45, 0.78, lum);
    float flash = pow(max(0.0, sin(uTime * aTwinkleSpeed * 1.4 + aPhase * 5.0)), 6.0) * isGold;

    vTwinkle = twinkle + flash * 0.9;
    vIsBright = isGold + flash * 0.6;
    vColor = aColor;

    float distScale = 230.0 / max(1.5, -mvPosition.z);
    gl_PointSize = clamp(aSize * (1.0 + flash * 0.55) * distScale * uPixelRatio, 1.5, 42.0);
  }
`;
var TREE_FRAG = `
  varying vec3 vColor;
  varying float vTwinkle;
  varying float vIsBright;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv) * 2.0;
    if (d > 1.0) discard;

    // Crisp hot core + silky radial glow halo
    float core = exp(-d * d * 8.5);
    float halo = pow(1.0 - d, 2.2) * 0.72;
    float alpha = (core + halo) * clamp(vTwinkle, 0.35, 1.4);

    // Push champagne/gold highlights slightly above 1.0 so selective Bloom ignites them
    vec3 col = vColor * (0.78 + core * 0.85 + vIsBright * 0.45) * vTwinkle;
    gl_FragColor = vec4(col, alpha);
  }
`;
var DUST_VERT = `
  uniform float uTime;
  uniform float uPixelRatio;

  attribute float aSize;
  attribute float aPhase;
  attribute vec3 aColor;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec3 p = position;
    float drift = mod(uTime * 0.18 + aPhase * 4.0, 14.0);
    p.y = 7.5 - drift;
    p.x += sin(uTime * 0.35 + aPhase * 3.0) * 0.45;
    p.z += cos(uTime * 0.28 + aPhase * 2.3) * 0.45;

    vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mvPos;

    float fadeY = smoothstep(-5.0, -2.5, p.y) * smoothstep(7.8, 5.2, p.y);
    float twinkle = 0.5 + 0.5 * sin(uTime * 1.6 + aPhase * 6.0);
    vAlpha = fadeY * (0.28 + 0.62 * twinkle);
    vColor = aColor;

    gl_PointSize = clamp(aSize * (170.0 / max(2.0, -mvPos.z)) * uPixelRatio, 1.0, 16.0);
  }
`;
var DUST_FRAG = `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv) * 2.0;
    if (d > 1.0) discard;
    float alpha = pow(1.0 - d, 2.0) * vAlpha;
    gl_FragColor = vec4(vColor * 1.15, alpha);
  }
`;
function TreeParticles({ morphRef }) {
	const matRef = import_react.useRef(null);
	const dustMatRef = import_react.useRef(null);
	const { geometry, uniforms } = import_react.useMemo(() => {
		const data = generateTreeParticles(6800);
		const geom = new BufferGeometry();
		geom.setAttribute("position", new BufferAttribute(data.treePositions, 3));
		geom.setAttribute("aScatterPos", new BufferAttribute(data.scatterPositions, 3));
		geom.setAttribute("aColor", new BufferAttribute(data.colors, 3));
		geom.setAttribute("aSize", new BufferAttribute(data.sizes, 1));
		geom.setAttribute("aPhase", new BufferAttribute(data.phases, 1));
		geom.setAttribute("aTwinkleSpeed", new BufferAttribute(data.twinkleSpeeds, 1));
		geom.computeBoundingSphere();
		return {
			geometry: geom,
			uniforms: {
				uMorph: { value: 0 },
				uTime: { value: 0 },
				uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) }
			}
		};
	}, []);
	const { dustGeom, dustUniforms } = import_react.useMemo(() => {
		const count = 1350;
		const positions = new Float32Array(count * 3);
		const colors = new Float32Array(count * 3);
		const sizes = new Float32Array(count);
		const phases = new Float32Array(count);
		const gold = new Color("#f4d896");
		const pale = new Color("#e8f4ee");
		const emerald = new Color("#5ad9a0");
		const tmp = new Color();
		let s = 133799;
		const rng = () => {
			s = s * 1664525 + 0x3c6ef35f >>> 0;
			return s / 4294967296;
		};
		for (let i = 0; i < count; i++) {
			const r = 2.6 + rng() * 14.5;
			const a = rng() * Math.PI * 2;
			positions[i * 3] = Math.cos(a) * r;
			positions[i * 3 + 1] = -4.5 + rng() * 12;
			positions[i * 3 + 2] = Math.sin(a) * r;
			const c = rng();
			if (c < .62) tmp.copy(gold);
			else if (c < .88) tmp.copy(pale);
			else tmp.copy(emerald);
			colors[i * 3] = tmp.r;
			colors[i * 3 + 1] = tmp.g;
			colors[i * 3 + 2] = tmp.b;
			sizes[i] = .06 + rng() * .14;
			phases[i] = rng() * Math.PI * 2;
		}
		const g = new BufferGeometry();
		g.setAttribute("position", new BufferAttribute(positions, 3));
		g.setAttribute("aColor", new BufferAttribute(colors, 3));
		g.setAttribute("aSize", new BufferAttribute(sizes, 1));
		g.setAttribute("aPhase", new BufferAttribute(phases, 1));
		return {
			dustGeom: g,
			dustUniforms: {
				uTime: { value: 0 },
				uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) }
			}
		};
	}, []);
	import_react.useEffect(() => {
		return () => {
			geometry.dispose();
			dustGeom.dispose();
		};
	}, [geometry, dustGeom]);
	useFrame((state) => {
		const t = state.clock.elapsedTime;
		if (matRef.current) {
			matRef.current.uniforms.uTime.value = t;
			matRef.current.uniforms.uMorph.value = morphRef.current;
		}
		if (dustMatRef.current) dustMatRef.current.uniforms.uTime.value = t;
	});
	return /* @__PURE__ */ import_jsx_runtime.jsxs("group", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("points", {
		geometry,
		frustumCulled: false,
		children: /* @__PURE__ */ import_jsx_runtime.jsx("shaderMaterial", {
			ref: matRef,
			vertexShader: TREE_VERT,
			fragmentShader: TREE_FRAG,
			uniforms,
			transparent: true,
			depthWrite: false,
			blending: 2
		})
	}), /* @__PURE__ */ import_jsx_runtime.jsx("points", {
		geometry: dustGeom,
		frustumCulled: false,
		children: /* @__PURE__ */ import_jsx_runtime.jsx("shaderMaterial", {
			ref: dustMatRef,
			vertexShader: DUST_VERT,
			fragmentShader: DUST_FRAG,
			uniforms: dustUniforms,
			transparent: true,
			depthWrite: false,
			blending: 2
		})
	})] });
}
// src/components/scene/polaroidTexture.ts
/**
* Generates a high-DPI Polaroid cream paper front texture with subtle paper grain,
* index metadata, and the editable caption rendered crisp at the bottom chin.
*/
function createPolaroidPaperTexture(filename, caption, subtitle) {
	const width = 512;
	const height = 640;
	const canvas = document.createElement("canvas");
	canvas.width = width;
	canvas.height = height;
	const ctx = canvas.getContext("2d");
	const grad = ctx.createLinearGradient(0, 0, width, height);
	grad.addColorStop(0, "#faf6ee");
	grad.addColorStop(.5, "#f4eee2");
	grad.addColorStop(1, "#ebe2d1");
	ctx.fillStyle = grad;
	ctx.fillRect(0, 0, width, height);
	ctx.fillStyle = "rgba(130, 112, 84, 0.045)";
	for (let i = 0; i < 600; i++) {
		const x = i * 97.3 % width;
		const y = i * 173.1 % height;
		ctx.fillRect(x, y, 2, 1.5);
	}
	ctx.strokeStyle = "rgba(40, 32, 22, 0.14)";
	ctx.lineWidth = 3;
	ctx.strokeRect(30, 34, 452, 452);
	ctx.fillStyle = "rgba(92, 78, 58, 0.42)";
	ctx.font = "500 15px \"DM Sans\", \"Noto Sans SC\", sans-serif";
	ctx.textAlign = "right";
	ctx.fillText(filename.replace(/\.[^.]+$/, ""), 480, 24);
	const cleanCaption = caption.trim() || "点击编辑这段回忆";
	ctx.fillStyle = "#2a2218";
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	let fontSize = 31;
	ctx.font = `600 ${fontSize}px "Noto Serif SC", "Cormorant Garamond", Georgia, serif`;
	while (ctx.measureText(cleanCaption).width > 444 && fontSize > 19) {
		fontSize -= 2;
		ctx.font = `600 ${fontSize}px "Noto Serif SC", "Cormorant Garamond", Georgia, serif`;
	}
	ctx.fillText(cleanCaption, width / 2, 540);
	if (subtitle.trim()) {
		ctx.fillStyle = "rgba(98, 82, 58, 0.65)";
		ctx.font = "500 18px \"DM Sans\", \"Noto Sans SC\", sans-serif";
		ctx.fillText(subtitle.trim(), width / 2, 586);
	}
	ctx.fillStyle = "rgba(186, 148, 72, 0.45)";
	ctx.fillRect(width / 2 - 36, 611, 72, 2);
	const texture = new CanvasTexture(canvas);
	texture.colorSpace = SRGBColorSpace;
	texture.anisotropy = 4;
	texture.needsUpdate = true;
	return texture;
}
/**
* Generates a radial glowing contact-floor reflection texture for underneath the tree.
*/
function createFloorGlowTexture() {
	const size = 512;
	const canvas = document.createElement("canvas");
	canvas.width = size;
	canvas.height = size;
	const ctx = canvas.getContext("2d");
	const cx = size / 2;
	const cy = size / 2;
	const grad = ctx.createRadialGradient(cx, cy, 12, cx, cy, cx);
	grad.addColorStop(0, "rgba(240, 206, 130, 0.42)");
	grad.addColorStop(.24, "rgba(32, 138, 96, 0.28)");
	grad.addColorStop(.55, "rgba(8, 48, 34, 0.14)");
	grad.addColorStop(1, "rgba(1, 19, 14, 0)");
	ctx.fillStyle = grad;
	ctx.fillRect(0, 0, size, size);
	ctx.strokeStyle = "rgba(232, 207, 155, 0.20)";
	ctx.lineWidth = 2;
	ctx.beginPath();
	ctx.arc(cx, cy, 155, 0, Math.PI * 2);
	ctx.stroke();
	ctx.strokeStyle = "rgba(232, 207, 155, 0.10)";
	ctx.lineWidth = 1.5;
	ctx.beginPath();
	ctx.arc(cx, cy, 205, 0, Math.PI * 2);
	ctx.stroke();
	const texture = new CanvasTexture(canvas);
	texture.colorSpace = SRGBColorSpace;
	texture.needsUpdate = true;
	return texture;
}
// src/components/scene/TreeOrnamentsAndGifts.tsx
var _dummy = new Object3D();
var _vec = new Vector3();
var _color = new Color();
function SpiralGarlands({ morphRef }) {
	const strandA = import_react.useMemo(() => generateSpiralGarland(4.6, 0, 155, .14, 101), []);
	const strandB = import_react.useMemo(() => generateSpiralGarland(4.3, Math.PI, 125, .22, 202), []);
	const tubeGeomA = import_react.useMemo(() => {
		const curve = new CatmullRomCurve3(strandA.curvePoints);
		return new TubeGeometry(curve, 220, .018, 6, false);
	}, [strandA]);
	const tubeGeomB = import_react.useMemo(() => {
		const curve = new CatmullRomCurve3(strandB.curvePoints);
		return new TubeGeometry(curve, 200, .014, 6, false);
	}, [strandB]);
	const allBulbs = import_react.useMemo(() => {
		const treePos = [...strandA.bulbTreePositions, ...strandB.bulbTreePositions];
		return {
			treePos,
			scatterPos: [...strandA.bulbScatterPositions, ...strandB.bulbScatterPositions],
			phases: [...strandA.bulbPhases, ...strandB.bulbPhases],
			colors: [...strandA.bulbColors, ...strandB.bulbColors],
			count: treePos.length
		};
	}, [strandA, strandB]);
	const bulbMeshRef = import_react.useRef(null);
	const tubeMatARef = import_react.useRef(null);
	const tubeMatBRef = import_react.useRef(null);
	const tubeMeshARef = import_react.useRef(null);
	const tubeMeshBRef = import_react.useRef(null);
	import_react.useEffect(() => {
		const mesh = bulbMeshRef.current;
		if (!mesh) return;
		for (let i = 0; i < allBulbs.count; i++) mesh.setColorAt(i, allBulbs.colors[i]);
		if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
	}, [allBulbs]);
	import_react.useEffect(() => {
		return () => {
			tubeGeomA.dispose();
			tubeGeomB.dispose();
		};
	}, [tubeGeomA, tubeGeomB]);
	useFrame((state) => {
		const m = morphRef.current;
		const t = m * m * (3 - 2 * m);
		const time = state.clock.elapsedTime;
		const ribbonOpacity = Math.max(0, 1 - t * 1.45);
		const ribbonScale = 1 + t * .7;
		if (tubeMeshARef.current && tubeMatARef.current) {
			tubeMeshARef.current.visible = ribbonOpacity > .02;
			tubeMeshARef.current.scale.setScalar(ribbonScale);
			tubeMatARef.current.opacity = ribbonOpacity * .85;
		}
		if (tubeMeshBRef.current && tubeMatBRef.current) {
			tubeMeshBRef.current.visible = ribbonOpacity > .02;
			tubeMeshBRef.current.scale.setScalar(ribbonScale);
			tubeMatBRef.current.opacity = ribbonOpacity * .65;
		}
		const mesh = bulbMeshRef.current;
		if (!mesh) return;
		for (let i = 0; i < allBulbs.count; i++) {
			_vec.lerpVectors(allBulbs.treePos[i], allBulbs.scatterPos[i], t);
			_vec.y += Math.sin(time * 1.4 + allBulbs.phases[i]) * (.02 + t * .09);
			const sc = .048 * (.72 + .35 * Math.sin(time * 2.8 + allBulbs.phases[i] * 2.1));
			_dummy.position.copy(_vec);
			_dummy.scale.setScalar(sc);
			_dummy.updateMatrix();
			mesh.setMatrixAt(i, _dummy.matrix);
		}
		mesh.instanceMatrix.needsUpdate = true;
	});
	return /* @__PURE__ */ import_jsx_runtime.jsxs("group", { children: [
		/* @__PURE__ */ import_jsx_runtime.jsx("mesh", {
			ref: tubeMeshARef,
			geometry: tubeGeomA,
			children: /* @__PURE__ */ import_jsx_runtime.jsx("meshStandardMaterial", {
				ref: tubeMatARef,
				color: "#f4d483",
				emissive: "#ffca5c",
				emissiveIntensity: 1.25,
				metalness: .85,
				roughness: .22,
				transparent: true,
				toneMapped: false
			})
		}),
		/* @__PURE__ */ import_jsx_runtime.jsx("mesh", {
			ref: tubeMeshBRef,
			geometry: tubeGeomB,
			children: /* @__PURE__ */ import_jsx_runtime.jsx("meshStandardMaterial", {
				ref: tubeMatBRef,
				color: "#e8c36c",
				emissive: "#f5b84b",
				emissiveIntensity: .95,
				metalness: .88,
				roughness: .24,
				transparent: true,
				toneMapped: false
			})
		}),
		/* @__PURE__ */ import_jsx_runtime.jsxs("instancedMesh", {
			ref: bulbMeshRef,
			args: [
				void 0,
				void 0,
				allBulbs.count
			],
			frustumCulled: false,
			children: [/* @__PURE__ */ import_jsx_runtime.jsx("sphereGeometry", { args: [
				1,
				10,
				10
			] }), /* @__PURE__ */ import_jsx_runtime.jsx("meshBasicMaterial", {
				color: "#fff3cc",
				toneMapped: false
			})]
		})
	] });
}
function TreeOrnaments({ morphRef }) {
	const ornaments = import_react.useMemo(() => generateOrnaments(76), []);
	const baubleRef = import_react.useRef(null);
	const capRef = import_react.useRef(null);
	import_react.useEffect(() => {
		const bauble = baubleRef.current;
		const cap = capRef.current;
		if (!bauble || !cap) return;
		ornaments.forEach((item, i) => {
			_color.set(item.color);
			bauble.setColorAt(i, _color);
		});
		if (bauble.instanceColor) bauble.instanceColor.needsUpdate = true;
	}, [ornaments]);
	useFrame((state) => {
		const bauble = baubleRef.current;
		const cap = capRef.current;
		if (!bauble || !cap) return;
		const m = morphRef.current;
		const t = m * m * (3 - 2 * m);
		const time = state.clock.elapsedTime;
		for (let i = 0; i < ornaments.length; i++) {
			const item = ornaments[i];
			_vec.lerpVectors(item.treePos, item.scatterPos, t);
			_vec.y += Math.sin(time * .8 + item.phase) * (.02 + t * .14);
			_dummy.position.copy(_vec);
			_dummy.rotation.set(0, time * .25 + item.phase, 0);
			_dummy.scale.setScalar(item.scale * (1 + t * .12));
			_dummy.updateMatrix();
			bauble.setMatrixAt(i, _dummy.matrix);
			_dummy.position.set(_vec.x, _vec.y + item.scale * .96, _vec.z);
			_dummy.scale.set(item.scale * .34, item.scale * .32, item.scale * .34);
			_dummy.updateMatrix();
			cap.setMatrixAt(i, _dummy.matrix);
		}
		bauble.instanceMatrix.needsUpdate = true;
		cap.instanceMatrix.needsUpdate = true;
	});
	return /* @__PURE__ */ import_jsx_runtime.jsxs("group", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("instancedMesh", {
		ref: baubleRef,
		args: [
			void 0,
			void 0,
			ornaments.length
		],
		frustumCulled: false,
		children: [/* @__PURE__ */ import_jsx_runtime.jsx("sphereGeometry", { args: [
			1,
			20,
			20
		] }), /* @__PURE__ */ import_jsx_runtime.jsx("meshStandardMaterial", {
			metalness: .9,
			roughness: .18,
			envMapIntensity: 1.35
		})]
	}), /* @__PURE__ */ import_jsx_runtime.jsxs("instancedMesh", {
		ref: capRef,
		args: [
			void 0,
			void 0,
			ornaments.length
		],
		frustumCulled: false,
		children: [/* @__PURE__ */ import_jsx_runtime.jsx("cylinderGeometry", { args: [
			.75,
			1,
			.9,
			10
		] }), /* @__PURE__ */ import_jsx_runtime.jsx("meshStandardMaterial", {
			color: "#e6c473",
			metalness: .95,
			roughness: .22
		})]
	})] });
}
function GiftBoxes({ morphRef }) {
	const boxes = import_react.useMemo(() => generateGiftBoxes(), []);
	const groupRefs = import_react.useRef([]);
	useFrame((state) => {
		const m = morphRef.current;
		const t = m * m * (3 - 2 * m);
		const time = state.clock.elapsedTime;
		boxes.forEach((box, idx) => {
			const grp = groupRefs.current[idx];
			if (!grp) return;
			_vec.lerpVectors(box.position, box.scatterPosition, t);
			if (t > .01) {
				_vec.y += Math.sin(time * .75 + box.phase) * .16 * t;
				grp.rotation.x = Math.sin(time * .4 + box.phase) * .25 * t;
				grp.rotation.z = Math.cos(time * .35 + box.phase) * .22 * t;
			} else {
				grp.rotation.x = 0;
				grp.rotation.z = 0;
			}
			grp.position.copy(_vec);
			grp.rotation.y = box.rotationY + time * .08 * t;
		});
	});
	return /* @__PURE__ */ import_jsx_runtime.jsx("group", { children: boxes.map((box, idx) => /* @__PURE__ */ import_jsx_runtime.jsxs("group", {
		ref: (el) => {
			groupRefs.current[idx] = el;
		},
		position: box.position,
		rotation: [
			0,
			box.rotationY,
			0
		],
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("mesh", {
				position: [
					0,
					box.height / 2,
					0
				],
				castShadow: true,
				receiveShadow: true,
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("boxGeometry", { args: [
					box.width,
					box.height,
					box.depth
				] }), /* @__PURE__ */ import_jsx_runtime.jsx("meshStandardMaterial", {
					color: box.boxColor,
					roughness: .48,
					metalness: .18
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("mesh", {
				position: [
					0,
					box.height - .03,
					0
				],
				castShadow: true,
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("boxGeometry", { args: [
					box.width + .06,
					.11,
					box.depth + .06
				] }), /* @__PURE__ */ import_jsx_runtime.jsx("meshStandardMaterial", {
					color: box.boxColor,
					roughness: .38,
					metalness: .28
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("mesh", {
				position: [
					0,
					box.height / 2 + .01,
					0
				],
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("boxGeometry", { args: [
					box.width + .08,
					box.height + .05,
					.095
				] }), /* @__PURE__ */ import_jsx_runtime.jsx("meshStandardMaterial", {
					color: box.ribbonColor,
					metalness: .85,
					roughness: .25
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("mesh", {
				position: [
					0,
					box.height / 2 + .01,
					0
				],
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("boxGeometry", { args: [
					.095,
					box.height + .05,
					box.depth + .08
				] }), /* @__PURE__ */ import_jsx_runtime.jsx("meshStandardMaterial", {
					color: box.ribbonColor,
					metalness: .85,
					roughness: .25
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("group", {
				position: [
					0,
					box.height + .055,
					0
				],
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("mesh", {
						position: [
							-.1,
							.055,
							0
						],
						rotation: [
							.2,
							.15,
							.65
						],
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("torusGeometry", { args: [
							.09,
							.025,
							8,
							18
						] }), /* @__PURE__ */ import_jsx_runtime.jsx("meshStandardMaterial", {
							color: box.ribbonColor,
							metalness: .88,
							roughness: .22
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("mesh", {
						position: [
							.1,
							.055,
							0
						],
						rotation: [
							.2,
							-.15,
							-.65
						],
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("torusGeometry", { args: [
							.09,
							.025,
							8,
							18
						] }), /* @__PURE__ */ import_jsx_runtime.jsx("meshStandardMaterial", {
							color: box.ribbonColor,
							metalness: .88,
							roughness: .22
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("mesh", {
						position: [
							0,
							.04,
							0
						],
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("sphereGeometry", { args: [
							.045,
							12,
							12
						] }), /* @__PURE__ */ import_jsx_runtime.jsx("meshStandardMaterial", {
							color: box.ribbonColor,
							metalness: .92,
							roughness: .18
						})]
					})
				]
			})
		]
	}, idx)) });
}
function TopStar({ morphRef }) {
	const starGroupRef = import_react.useRef(null);
	const ringARef = import_react.useRef(null);
	const ringBRef = import_react.useRef(null);
	const starGeom = import_react.useMemo(() => {
		const shape = new Shape();
		const outerR = .56;
		const innerR = .23;
		const spikes = 5;
		for (let i = 0; i < 10; i++) {
			const r = i % 2 === 0 ? outerR : innerR;
			const angle = i * Math.PI / spikes + Math.PI / 2;
			const x = Math.cos(angle) * r;
			const y = Math.sin(angle) * r;
			if (i === 0) shape.moveTo(x, y);
			else shape.lineTo(x, y);
		}
		shape.closePath();
		const geom = new ExtrudeGeometry(shape, {
			depth: .14,
			bevelEnabled: true,
			bevelThickness: .075,
			bevelSize: .055,
			bevelSegments: 3
		});
		geom.center();
		return geom;
	}, []);
	import_react.useEffect(() => {
		return () => {
			starGeom.dispose();
		};
	}, [starGeom]);
	useFrame((state) => {
		const time = state.clock.elapsedTime;
		const m = morphRef.current;
		const t = m * m * (3 - 2 * m);
		if (starGroupRef.current) {
			starGroupRef.current.position.y = TREE_TOP_Y + .34 + t * 1.45 + Math.sin(time * 1.6) * .06;
			starGroupRef.current.rotation.y = time * .55;
			const pulse = 1 + Math.sin(time * 2.4) * .05;
			starGroupRef.current.scale.setScalar(pulse * (1 + t * .25));
		}
		if (ringARef.current) {
			ringARef.current.rotation.x = time * .7;
			ringARef.current.rotation.y = time * .3;
		}
		if (ringBRef.current) {
			ringBRef.current.rotation.x = -time * .45 + Math.PI / 3;
			ringBRef.current.rotation.z = time * .5;
		}
	});
	return /* @__PURE__ */ import_jsx_runtime.jsxs("group", {
		ref: starGroupRef,
		position: [
			0,
			TREE_TOP_Y + .34,
			0
		],
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx("mesh", {
				geometry: starGeom,
				children: /* @__PURE__ */ import_jsx_runtime.jsx("meshStandardMaterial", {
					color: "#ffe6a0",
					emissive: "#ffca55",
					emissiveIntensity: 2.4,
					metalness: .6,
					roughness: .18,
					toneMapped: false
				})
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("mesh", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("sphereGeometry", { args: [
				.32,
				16,
				16
			] }), /* @__PURE__ */ import_jsx_runtime.jsx("meshBasicMaterial", {
				color: "#fff3c9",
				transparent: true,
				opacity: .35,
				depthWrite: false,
				toneMapped: false
			})] }),
			/* @__PURE__ */ import_jsx_runtime.jsxs("mesh", {
				ref: ringARef,
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("torusGeometry", { args: [
					.82,
					.011,
					8,
					64
				] }), /* @__PURE__ */ import_jsx_runtime.jsx("meshBasicMaterial", {
					color: "#f5d588",
					transparent: true,
					opacity: .65,
					toneMapped: false
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("mesh", {
				ref: ringBRef,
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("torusGeometry", { args: [
					1.02,
					.008,
					8,
					64
				] }), /* @__PURE__ */ import_jsx_runtime.jsx("meshBasicMaterial", {
					color: "#ffe8ad",
					transparent: true,
					opacity: .4,
					toneMapped: false
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("pointLight", {
				color: "#ffda8c",
				intensity: 10,
				distance: 10,
				decay: 2
			})
		]
	});
}
function TreeFloor({ morphRef }) {
	const glowTex = import_react.useMemo(() => createFloorGlowTexture(), []);
	const matRef = import_react.useRef(null);
	import_react.useEffect(() => {
		return () => {
			glowTex.dispose();
		};
	}, [glowTex]);
	useFrame(() => {
		if (matRef.current) matRef.current.opacity = Math.max(.08, .9 - morphRef.current * .72);
	});
	return /* @__PURE__ */ import_jsx_runtime.jsxs("group", {
		position: [
			0,
			FLOOR_Y,
			0
		],
		children: [/* @__PURE__ */ import_jsx_runtime.jsxs("mesh", {
			rotation: [
				-Math.PI / 2,
				0,
				0
			],
			position: [
				0,
				-.01,
				0
			],
			children: [/* @__PURE__ */ import_jsx_runtime.jsx("planeGeometry", { args: [11.5, 11.5] }), /* @__PURE__ */ import_jsx_runtime.jsx("meshBasicMaterial", {
				ref: matRef,
				map: glowTex,
				transparent: true,
				opacity: .9,
				depthWrite: false,
				blending: 2
			})]
		}), /* @__PURE__ */ import_jsx_runtime.jsxs("mesh", {
			rotation: [
				-Math.PI / 2,
				0,
				0
			],
			position: [
				0,
				-.02,
				0
			],
			receiveShadow: true,
			children: [/* @__PURE__ */ import_jsx_runtime.jsx("circleGeometry", { args: [18, 48] }), /* @__PURE__ */ import_jsx_runtime.jsx("meshStandardMaterial", {
				color: "#01120d",
				roughness: .85,
				metalness: .12
			})]
		})]
	});
}
// src/components/scene/PolaroidCard.tsx
var _targetWorldPos = new Vector3();
var _targetLocalPos = new Vector3();
var _targetWorldQuat = new Quaternion();
var _parentWorldQuatInv = new Quaternion();
var _targetLocalQuat = new Quaternion();
var _cameraForward = new Vector3();
var _cameraRight = new Vector3();
var _homePos = new Vector3();
var _homeQuat = new Quaternion();
var _homeEuler = new Euler();
var _scatterQuat = new Quaternion();
var _treeQuat = new Quaternion();
var _scaleVec = new Vector3();
var PHOTO_SIZE = 512;
var imageCache = /* @__PURE__ */ new Map();
function isCrossOriginUrl(url) {
	if (!/^https?:\/\//i.test(url)) return false;
	if (typeof window === "undefined") return false;
	return !url.startsWith(window.location.origin);
}
function paintPlaceholder(canvas) {
	const ctx = canvas.getContext("2d");
	if (!ctx) return;
	const grad = ctx.createLinearGradient(0, 0, PHOTO_SIZE, PHOTO_SIZE);
	grad.addColorStop(0, "#2a2620");
	grad.addColorStop(1, "#1c1914");
	ctx.fillStyle = grad;
	ctx.fillRect(0, 0, PHOTO_SIZE, PHOTO_SIZE);
}
function paintCoverCroppedImage(canvas, img) {
	const ctx = canvas.getContext("2d");
	if (!ctx) return;
	const iw = img.naturalWidth || img.width;
	const ih = img.naturalHeight || img.height;
	if (iw <= 0 || ih <= 0) return;
	const scale = Math.max(PHOTO_SIZE / iw, PHOTO_SIZE / ih);
	const sw = PHOTO_SIZE / scale;
	const sh = PHOTO_SIZE / scale;
	const sx = (iw - sw) / 2;
	const sy = ih > iw ? Math.max(0, (ih - sh) * .28) : (ih - sh) / 2;
	ctx.fillStyle = "#181816";
	ctx.fillRect(0, 0, PHOTO_SIZE, PHOTO_SIZE);
	ctx.drawImage(img, sx, sy, sw, sh, 0, 0, PHOTO_SIZE, PHOTO_SIZE);
}
function loadImageElement(url, allowCors) {
	return new Promise((resolve, reject) => {
		const img = new Image();
		if (allowCors) img.crossOrigin = "anonymous";
		img.decoding = "async";
		img.onload = () => {
			if ((img.naturalWidth || img.width) > 0) resolve(img);
			else reject(/* @__PURE__ */ new Error("Empty image dimensions"));
		};
		img.onerror = (err) => reject(err);
		img.src = url;
	});
}
async function fetchImageCached(url) {
	const cached = imageCache.get(url);
	if (cached && cached.complete && cached.naturalWidth > 0) return cached;
	const useCors = isCrossOriginUrl(url);
	let img;
	try {
		img = await loadImageElement(url, useCors);
	} catch {
		img = await loadImageElement(url, false);
	}
	imageCache.set(url, img);
	return img;
}
function PolaroidCard({ photo, anchor, morphRef, isFocused, visible, treeGroupRef, onSelect, registerWorldGetter }) {
	const groupRef = import_react.useRef(null);
	const clipGroupRef = import_react.useRef(null);
	const photoMatRef = import_react.useRef(null);
	const paperMatRef = import_react.useRef(null);
	const photoCanvasRef = import_react.useRef(null);
	const [hovered, setHovered] = import_react.useState(false);
	const [photoTex, setPhotoTex] = import_react.useState(null);
	const [paperTex, setPaperTex] = import_react.useState(null);
	const { camera } = useThree();
	const imgUrl = photo.customUrl || photo.defaultUrl;
	import_react.useEffect(() => {
		registerWorldGetter(photo.id, () => {
			const out = new Vector3();
			if (groupRef.current) groupRef.current.getWorldPosition(out);
			return out;
		});
	}, [photo.id, registerWorldGetter]);
	import_react.useEffect(() => {
		let active = true;
		if (!photoCanvasRef.current) {
			const c = document.createElement("canvas");
			c.width = PHOTO_SIZE;
			c.height = PHOTO_SIZE;
			paintPlaceholder(c);
			photoCanvasRef.current = c;
		}
		const canvas = photoCanvasRef.current;
		const cached = imageCache.get(imgUrl);
		if (cached && cached.complete && cached.naturalWidth > 0) paintCoverCroppedImage(canvas, cached);
		else paintPlaceholder(canvas);
		const tex = new CanvasTexture(canvas);
		tex.colorSpace = SRGBColorSpace;
		tex.anisotropy = 4;
		tex.needsUpdate = true;
		if (photoMatRef.current) {
			photoMatRef.current.map = tex;
			photoMatRef.current.emissiveMap = tex;
			photoMatRef.current.color.set("#ffffff");
			photoMatRef.current.needsUpdate = true;
		}
		setPhotoTex(tex);
		if (!cached || !cached.complete || cached.naturalWidth === 0) fetchImageCached(imgUrl).then((img) => {
			if (!active) return;
			paintCoverCroppedImage(canvas, img);
			tex.needsUpdate = true;
			if (photoMatRef.current) {
				photoMatRef.current.map = tex;
				photoMatRef.current.emissiveMap = tex;
				photoMatRef.current.color.set("#ffffff");
				photoMatRef.current.needsUpdate = true;
			}
		}).catch(() => {});
		return () => {
			active = false;
			tex.dispose();
		};
	}, [imgUrl]);
	import_react.useEffect(() => {
		const tex = createPolaroidPaperTexture(photo.filename, photo.caption, photo.subtitle);
		if (paperMatRef.current) {
			paperMatRef.current.map = tex;
			paperMatRef.current.needsUpdate = true;
		}
		setPaperTex(tex);
		return () => {
			tex.dispose();
		};
	}, [
		photo.filename,
		photo.caption,
		photo.subtitle
	]);
	import_react.useEffect(() => {
		if (hovered && visible) {
			document.body.style.cursor = "pointer";
			return () => {
				document.body.style.cursor = "default";
			};
		}
	}, [hovered, visible]);
	useFrame((state, delta) => {
		const grp = groupRef.current;
		if (!grp) return;
		const dt = Math.min(delta, .05);
		const time = state.clock.elapsedTime;
		const m = morphRef.current;
		const smoothMorph = m * m * (3 - 2 * m);
		if (isFocused && treeGroupRef.current) {
			_cameraForward.set(0, 0, -1).applyQuaternion(camera.quaternion);
			_cameraRight.set(0, 1, 0).applyQuaternion(camera.quaternion);
			const distance = camera.position.length() < 9 ? 3.55 : 4.1;
			_targetWorldPos.copy(camera.position).addScaledVector(_cameraForward, distance).addScaledVector(_cameraRight, .22);
			_targetLocalPos.copy(_targetWorldPos);
			treeGroupRef.current.worldToLocal(_targetLocalPos);
			_targetWorldQuat.copy(camera.quaternion);
			treeGroupRef.current.getWorldQuaternion(_parentWorldQuatInv);
			_parentWorldQuatInv.invert();
			_targetLocalQuat.copy(_parentWorldQuatInv).multiply(_targetWorldQuat);
			grp.position.lerp(_targetLocalPos, 1 - Math.exp(-7.5 * dt));
			grp.quaternion.slerp(_targetLocalQuat, 1 - Math.exp(-8 * dt));
			_scaleVec.setScalar(1.88);
			grp.scale.lerp(_scaleVec, 1 - Math.exp(-7 * dt));
			if (clipGroupRef.current) clipGroupRef.current.scale.lerp(_scaleVec.setScalar(.01), 1 - Math.exp(-10 * dt));
			return;
		}
		_homePos.lerpVectors(anchor.treePos, anchor.scatterPos, smoothMorph);
		const sway = Math.sin(time * 1.15 + anchor.swingPhase) * .045;
		_homePos.y += Math.sin(time * .9 + anchor.swingPhase) * (.025 + smoothMorph * .14);
		_treeQuat.setFromEuler(_homeEuler.set(anchor.treeRot.x + sway * .45, anchor.treeRot.y, anchor.treeRot.z + sway * .7, "YXZ"));
		_scatterQuat.setFromEuler(_homeEuler.set(anchor.scatterRot.x + sway * .35, anchor.scatterRot.y, anchor.scatterRot.z + sway * .6, "YXZ"));
		_homeQuat.slerpQuaternions(_treeQuat, _scatterQuat, smoothMorph);
		grp.position.lerp(_homePos, 1 - Math.exp(-5.5 * dt));
		grp.quaternion.slerp(_homeQuat, 1 - Math.exp(-5.5 * dt));
		const targetScale = hovered && visible ? 1.14 : .96 + smoothMorph * .14;
		_scaleVec.setScalar(targetScale);
		grp.scale.lerp(_scaleVec, 1 - Math.exp(-8 * dt));
		if (clipGroupRef.current) {
			const clipTarget = smoothMorph > .55 ? .01 : 1;
			_scaleVec.setScalar(clipTarget);
			clipGroupRef.current.scale.lerp(_scaleVec, 1 - Math.exp(-8 * dt));
		}
	});
	const isShown = visible || isFocused;
	return /* @__PURE__ */ import_jsx_runtime.jsxs("group", {
		ref: groupRef,
		visible: isShown,
		position: anchor.treePos,
		rotation: anchor.treeRot,
		onClick: (e) => {
			if (!isShown) return;
			e.stopPropagation();
			onSelect(photo.id);
		},
		onPointerOver: (e) => {
			if (!isShown) return;
			e.stopPropagation();
			setHovered(true);
		},
		onPointerOut: () => setHovered(false),
		children: [
			(isFocused || hovered) && /* @__PURE__ */ import_jsx_runtime.jsxs("mesh", {
				position: [
					0,
					0,
					-.028
				],
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("planeGeometry", { args: [1.04, 1.28] }), /* @__PURE__ */ import_jsx_runtime.jsx("meshBasicMaterial", {
					color: isFocused ? "#ffdf9a" : "#f2cf84",
					transparent: true,
					opacity: isFocused ? .24 : .16,
					depthWrite: false
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("mesh", {
				castShadow: true,
				receiveShadow: true,
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("boxGeometry", { args: [
					.96,
					1.2,
					.022
				] }), /* @__PURE__ */ import_jsx_runtime.jsx("meshStandardMaterial", {
					color: "#efe6d5",
					roughness: .82,
					metalness: .04
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("mesh", {
				position: [
					0,
					0,
					.013
				],
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("planeGeometry", { args: [.96, 1.2] }), /* @__PURE__ */ import_jsx_runtime.jsx("meshStandardMaterial", {
					ref: paperMatRef,
					map: paperTex,
					roughness: .78,
					metalness: .02,
					emissive: isFocused ? "#fff5e0" : "#4a3d28",
					emissiveIntensity: isFocused ? .22 : .06
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("mesh", {
				position: [
					0,
					.115,
					.019
				],
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("planeGeometry", { args: [.84, .84] }), /* @__PURE__ */ import_jsx_runtime.jsx("meshStandardMaterial", {
					ref: photoMatRef,
					map: photoTex,
					emissiveMap: photoTex,
					color: "#ffffff",
					roughness: .32,
					metalness: .04,
					emissive: "#f5efe4",
					emissiveIntensity: isFocused ? .36 : .2,
					polygonOffset: true,
					polygonOffsetFactor: -1,
					polygonOffsetUnits: -1
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("mesh", {
				position: [
					0,
					0,
					-.013
				],
				rotation: [
					0,
					Math.PI,
					0
				],
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("planeGeometry", { args: [.96, 1.2] }), /* @__PURE__ */ import_jsx_runtime.jsx("meshStandardMaterial", {
					color: "#dfd4be",
					roughness: .86,
					metalness: .05
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("group", {
				ref: clipGroupRef,
				position: [
					0,
					.62,
					.018
				],
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("mesh", {
						position: [
							0,
							.17,
							-.01
						],
						rotation: [
							Math.PI / 2,
							0,
							0
						],
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("torusGeometry", { args: [
							.045,
							.008,
							6,
							14
						] }), /* @__PURE__ */ import_jsx_runtime.jsx("meshStandardMaterial", {
							color: "#e0be6f",
							metalness: .86,
							roughness: .28
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("mesh", {
						position: [
							0,
							.03,
							.03
						],
						rotation: [
							.08,
							0,
							0
						],
						castShadow: true,
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("boxGeometry", { args: [
							.105,
							.3,
							.034
						] }), /* @__PURE__ */ import_jsx_runtime.jsx("meshStandardMaterial", {
							color: "#b98a5a",
							roughness: .76,
							metalness: .03
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("mesh", {
						position: [
							0,
							.03,
							-.03
						],
						rotation: [
							-.08,
							0,
							0
						],
						castShadow: true,
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("boxGeometry", { args: [
							.105,
							.3,
							.034
						] }), /* @__PURE__ */ import_jsx_runtime.jsx("meshStandardMaterial", {
							color: "#9e7144",
							roughness: .8,
							metalness: .03
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("mesh", {
						position: [
							0,
							.045,
							0
						],
						rotation: [
							0,
							0,
							Math.PI / 2
						],
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("cylinderGeometry", { args: [
							.022,
							.022,
							.125,
							10
						] }), /* @__PURE__ */ import_jsx_runtime.jsx("meshStandardMaterial", {
							color: "#d9b45b",
							metalness: .92,
							roughness: .22
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("mesh", {
						position: [
							.058,
							.01,
							.024
						],
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("boxGeometry", { args: [
							.012,
							.09,
							.012
						] }), /* @__PURE__ */ import_jsx_runtime.jsx("meshStandardMaterial", {
							color: "#d9b45b",
							metalness: .92,
							roughness: .22
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("mesh", {
						position: [
							-.058,
							.01,
							.024
						],
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("boxGeometry", { args: [
							.012,
							.09,
							.012
						] }), /* @__PURE__ */ import_jsx_runtime.jsx("meshStandardMaterial", {
							color: "#d9b45b",
							metalness: .92,
							roughness: .22
						})]
					})
				]
			})
		]
	});
}
// src/components/scene/NightSkyEffects.tsx
function createRng(seed = 88481225) {
	let s = seed >>> 0;
	return () => {
		s = s * 1664525 + 0x3c6ef35f >>> 0;
		return s / 4294967296;
	};
}
var SNOW_SOFT_VERT = `
  uniform float uTime;
  uniform float uPixelRatio;

  attribute float aSize;
  attribute float aPhase;
  attribute float aSpeed;
  attribute float aDrift;

  varying float vAlpha;

  void main() {
    vec3 p = position;
    float spanY = 18.0;
    float fall = mod(uTime * aSpeed + aPhase * 7.3, spanY);
    p.y = 9.5 - fall;

    // Natural sinusoidal winter breeze
    p.x += sin(uTime * 0.42 + aPhase * 4.1) * aDrift + cos(uTime * 0.19 + p.y * 0.25) * 0.35;
    p.z += cos(uTime * 0.34 + aPhase * 3.7) * (aDrift * 0.85);

    vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mvPos;

    float fadeY = smoothstep(-8.2, -5.2, p.y) * smoothstep(9.5, 6.8, p.y);
    float twinkle = 0.72 + 0.28 * sin(uTime * 1.4 + aPhase * 9.0);
    vAlpha = fadeY * twinkle * 0.78;

    float dist = max(2.2, -mvPos.z);
    gl_PointSize = clamp(aSize * (210.0 / dist) * uPixelRatio, 1.5, 18.0);
  }
`;
var SNOW_SOFT_FRAG = `
  varying float vAlpha;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv) * 2.0;
    if (d > 1.0) discard;
    float soft = pow(1.0 - d, 1.85);
    vec3 col = mix(vec3(0.84, 0.94, 0.91), vec3(1.0, 0.98, 0.92), soft);
    gl_FragColor = vec4(col, soft * vAlpha);
  }
`;
var SNOW_CRYSTAL_VERT = `
  uniform float uTime;
  uniform float uPixelRatio;

  attribute float aSize;
  attribute float aPhase;
  attribute float aSpeed;
  attribute float aSpin;

  varying float vAlpha;
  varying float vRot;

  void main() {
    vec3 p = position;
    float spanY = 16.5;
    float fall = mod(uTime * aSpeed + aPhase * 5.9, spanY);
    p.y = 8.8 - fall;

    p.x += sin(uTime * 0.55 + aPhase * 3.1) * 0.75 + uTime * 0.08 * sin(aPhase);
    p.x = mod(p.x + 15.0, 30.0) - 15.0;
    p.z += cos(uTime * 0.41 + aPhase * 2.7) * 0.55;

    vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mvPos;

    float fadeY = smoothstep(-7.5, -4.8, p.y) * smoothstep(8.8, 6.2, p.y);
    float shimmer = 0.76 + 0.24 * sin(uTime * 2.2 + aPhase * 6.0);
    vAlpha = fadeY * shimmer * 0.88;
    vRot = uTime * aSpin + aPhase * 6.28318;

    float dist = max(2.4, -mvPos.z);
    gl_PointSize = clamp(aSize * (250.0 / dist) * uPixelRatio, 3.0, 26.0);
  }
`;
var SNOW_CRYSTAL_FRAG = `
  varying float vAlpha;
  varying float vRot;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float cs = cos(vRot);
    float sn = sin(vRot);
    uv = mat2(cs, -sn, sn, cs) * uv;

    float d = length(uv) * 2.0;
    if (d > 1.0) discard;

    float ang = atan(uv.y, uv.x);
    // 6-branch crystalline snowflake silhouette
    float rays = pow(abs(cos(ang * 3.0)), 6.0);
    float core = exp(-d * d * 9.0);
    float arms = rays * smoothstep(1.0, 0.12, d) * 0.85;
    float halo = pow(1.0 - d, 2.8) * 0.35;

    float alpha = (core + arms + halo) * vAlpha;
    if (alpha < 0.02) discard;

    vec3 col = mix(vec3(0.86, 0.95, 0.93), vec3(1.0, 0.97, 0.88), core);
    gl_FragColor = vec4(col * 1.12, alpha);
  }
`;
function BackgroundSnowfall() {
	const softMatRef = import_react.useRef(null);
	const crystalMatRef = import_react.useRef(null);
	const { softGeom, softUniforms, crystalGeom, crystalUniforms } = import_react.useMemo(() => {
		const rng = createRng(20261224);
		const softCount = 1900;
		const sPos = new Float32Array(softCount * 3);
		const sSize = new Float32Array(softCount);
		const sPhase = new Float32Array(softCount);
		const sSpeed = new Float32Array(softCount);
		const sDrift = new Float32Array(softCount);
		for (let i = 0; i < softCount; i++) {
			const i3 = i * 3;
			sPos[i3] = (rng() - .5) * 24 * 1.2;
			sPos[i3 + 1] = (rng() - .5) * 18;
			const zRoll = rng();
			sPos[i3 + 2] = zRoll < .65 ? -2 - rng() * 19 : (rng() - .5) * 16;
			sSize[i] = .09 + rng() * .24;
			sPhase[i] = rng() * 6.28318;
			sSpeed[i] = .42 + rng() * .85;
			sDrift[i] = .35 + rng() * .95;
		}
		const sg = new BufferGeometry();
		sg.setAttribute("position", new BufferAttribute(sPos, 3));
		sg.setAttribute("aSize", new BufferAttribute(sSize, 1));
		sg.setAttribute("aPhase", new BufferAttribute(sPhase, 1));
		sg.setAttribute("aSpeed", new BufferAttribute(sSpeed, 1));
		sg.setAttribute("aDrift", new BufferAttribute(sDrift, 1));
		const crystalCount = 480;
		const cPos = new Float32Array(crystalCount * 3);
		const cSize = new Float32Array(crystalCount);
		const cPhase = new Float32Array(crystalCount);
		const cSpeed = new Float32Array(crystalCount);
		const cSpin = new Float32Array(crystalCount);
		for (let i = 0; i < crystalCount; i++) {
			const i3 = i * 3;
			cPos[i3] = (rng() - .5) * 26;
			cPos[i3 + 1] = (rng() - .5) * 16;
			cPos[i3 + 2] = (rng() - .5) * 20 - 1.5;
			cSize[i] = .22 + rng() * .3;
			cPhase[i] = rng() * 6.28318;
			cSpeed[i] = .55 + rng() * .72;
			cSpin[i] = (rng() - .5) * 1.1;
		}
		const cg = new BufferGeometry();
		cg.setAttribute("position", new BufferAttribute(cPos, 3));
		cg.setAttribute("aSize", new BufferAttribute(cSize, 1));
		cg.setAttribute("aPhase", new BufferAttribute(cPhase, 1));
		cg.setAttribute("aSpeed", new BufferAttribute(cSpeed, 1));
		cg.setAttribute("aSpin", new BufferAttribute(cSpin, 1));
		const dpr = Math.min(window.devicePixelRatio || 1, 2);
		return {
			softGeom: sg,
			softUniforms: {
				uTime: { value: 0 },
				uPixelRatio: { value: dpr }
			},
			crystalGeom: cg,
			crystalUniforms: {
				uTime: { value: 0 },
				uPixelRatio: { value: dpr }
			}
		};
	}, []);
	import_react.useEffect(() => {
		return () => {
			softGeom.dispose();
			crystalGeom.dispose();
		};
	}, [softGeom, crystalGeom]);
	useFrame((state) => {
		const t = state.clock.elapsedTime;
		if (softMatRef.current) softMatRef.current.uniforms.uTime.value = t;
		if (crystalMatRef.current) crystalMatRef.current.uniforms.uTime.value = t;
	});
	return /* @__PURE__ */ import_jsx_runtime.jsxs("group", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("points", {
		geometry: softGeom,
		frustumCulled: false,
		children: /* @__PURE__ */ import_jsx_runtime.jsx("shaderMaterial", {
			ref: softMatRef,
			vertexShader: SNOW_SOFT_VERT,
			fragmentShader: SNOW_SOFT_FRAG,
			uniforms: softUniforms,
			transparent: true,
			depthWrite: false,
			blending: 2
		})
	}), /* @__PURE__ */ import_jsx_runtime.jsx("points", {
		geometry: crystalGeom,
		frustumCulled: false,
		children: /* @__PURE__ */ import_jsx_runtime.jsx("shaderMaterial", {
			ref: crystalMatRef,
			vertexShader: SNOW_CRYSTAL_VERT,
			fragmentShader: SNOW_CRYSTAL_FRAG,
			uniforms: crystalUniforms,
			transparent: true,
			depthWrite: false,
			blending: 2
		})
	})] });
}
var METEOR_TAIL_VERT = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;
var METEOR_TAIL_FRAG = `
  uniform float uOpacity;
  uniform vec3 uHeadColor;
  uniform vec3 uTailColor;
  varying vec2 vUv;

  void main() {
    // vUv.y = 1.0 at head, 0.0 at fading end
    float along = pow(clamp(vUv.y, 0.0, 1.0), 2.4);
    // Soft lateral fade so tail reads like glowing stardust instead of a hard ribbon
    float across = pow(1.0 - abs(vUv.x - 0.5) * 2.0, 2.0);
    float alpha = along * across * uOpacity;
    vec3 col = mix(uTailColor, uHeadColor, pow(vUv.y, 1.5)) * (1.2 + along * 1.4);
    gl_FragColor = vec4(col, alpha);
  }
`;
var _meteorPos = new Vector3();
var _upAxis = new Vector3(0, 1, 0);
function SingleMeteor({ spec }) {
	const groupRef = import_react.useRef(null);
	const headMatRef = import_react.useRef(null);
	const haloMatRef = import_react.useRef(null);
	const tailUniforms = import_react.useMemo(() => ({
		uOpacity: { value: 0 },
		uHeadColor: { value: new Color(spec.headColor) },
		uTailColor: { value: new Color(spec.tailColor) }
	}), [spec.headColor, spec.tailColor]);
	const tailQuat = import_react.useMemo(() => {
		const q = new Quaternion();
		q.setFromUnitVectors(_upAxis, spec.dir.clone().normalize());
		return q;
	}, [spec.dir]);
	useFrame((state) => {
		const grp = groupRef.current;
		if (!grp) return;
		const cycleT = (state.clock.elapsedTime + spec.delay) % spec.period;
		if (cycleT > spec.life) {
			grp.visible = false;
			return;
		}
		grp.visible = true;
		const progress = cycleT / spec.life;
		const opacity = Math.sin(Math.min(1, progress * 3.8) * Math.PI * .5) * Math.pow(1 - Math.max(0, (progress - .52) / .48), 1.4);
		_meteorPos.copy(spec.start).addScaledVector(spec.dir, spec.speed * cycleT);
		grp.position.copy(_meteorPos);
		tailUniforms.uOpacity.value = opacity * .92;
		if (headMatRef.current) headMatRef.current.opacity = opacity;
		if (haloMatRef.current) haloMatRef.current.opacity = opacity * .52;
	});
	return /* @__PURE__ */ import_jsx_runtime.jsxs("group", {
		ref: groupRef,
		quaternion: tailQuat,
		visible: false,
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("mesh", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("sphereGeometry", { args: [
				.085,
				10,
				10
			] }), /* @__PURE__ */ import_jsx_runtime.jsx("meshBasicMaterial", {
				ref: headMatRef,
				color: spec.headColor,
				transparent: true,
				opacity: 0,
				depthWrite: false,
				blending: 2,
				toneMapped: false
			})] }),
			/* @__PURE__ */ import_jsx_runtime.jsxs("mesh", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("sphereGeometry", { args: [
				.24,
				10,
				10
			] }), /* @__PURE__ */ import_jsx_runtime.jsx("meshBasicMaterial", {
				ref: haloMatRef,
				color: spec.headColor,
				transparent: true,
				opacity: 0,
				depthWrite: false,
				blending: 2,
				toneMapped: false
			})] }),
			/* @__PURE__ */ import_jsx_runtime.jsxs("mesh", {
				position: [
					0,
					-spec.length / 2,
					0
				],
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("planeGeometry", { args: [.19, spec.length] }), /* @__PURE__ */ import_jsx_runtime.jsx("shaderMaterial", {
					vertexShader: METEOR_TAIL_VERT,
					fragmentShader: METEOR_TAIL_FRAG,
					uniforms: tailUniforms,
					transparent: true,
					depthWrite: false,
					side: 2,
					blending: 2,
					toneMapped: false
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("mesh", {
				position: [
					0,
					-spec.length / 2,
					0
				],
				rotation: [
					0,
					Math.PI / 2,
					0
				],
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("planeGeometry", { args: [.19, spec.length] }), /* @__PURE__ */ import_jsx_runtime.jsx("shaderMaterial", {
					vertexShader: METEOR_TAIL_VERT,
					fragmentShader: METEOR_TAIL_FRAG,
					uniforms: tailUniforms,
					transparent: true,
					depthWrite: false,
					side: 2,
					blending: 2,
					toneMapped: false
				})]
			})
		]
	});
}
function ShootingStars() {
	const specs = import_react.useMemo(() => {
		return [
			{
				sx: 11.5,
				sy: 8.6,
				sz: -14,
				dx: -.92,
				dy: -.39,
				dz: .04,
				speed: 9.2,
				len: 5.2,
				delay: 1.5,
				period: 7.5,
				life: 2.3,
				head: "#fff6d8",
				tail: "#f0b857"
			},
			{
				sx: -13,
				sy: 7.8,
				sz: -16,
				dx: .9,
				dy: -.43,
				dz: .05,
				speed: 8.4,
				len: 4.8,
				delay: 4.2,
				period: 9.2,
				life: 2.5,
				head: "#fff9eb",
				tail: "#9ee8cc"
			},
			{
				sx: 7.5,
				sy: 9.8,
				sz: -12.5,
				dx: -.78,
				dy: -.62,
				dz: .03,
				speed: 10.4,
				len: 4.2,
				delay: 6.4,
				period: 8.4,
				life: 1.85,
				head: "#ffefc2",
				tail: "#e6b85c"
			},
			{
				sx: 14,
				sy: 6.2,
				sz: -19,
				dx: -.96,
				dy: -.28,
				dz: 0,
				speed: 11,
				len: 6.4,
				delay: 8.8,
				period: 11.5,
				life: 2.4,
				head: "#fffbe6",
				tail: "#e8cf9b"
			},
			{
				sx: -10.5,
				sy: 9.2,
				sz: -17.5,
				dx: .85,
				dy: -.52,
				dz: .06,
				speed: 8.8,
				len: 4.5,
				delay: 2.8,
				period: 10.2,
				life: 2.1,
				head: "#e6fff5",
				tail: "#4fc996"
			},
			{
				sx: 12.2,
				sy: 4.5,
				sz: -15.5,
				dx: -.94,
				dy: -.34,
				dz: .02,
				speed: 7.6,
				len: 3.9,
				delay: 5.5,
				period: 12,
				life: 2.25,
				head: "#fff2cc",
				tail: "#d9a441"
			}
		].map((m) => ({
			start: new Vector3(m.sx, m.sy, m.sz),
			dir: new Vector3(m.dx, m.dy, m.dz).normalize(),
			speed: m.speed,
			length: m.len,
			delay: m.delay,
			period: m.period,
			life: m.life,
			headColor: m.head,
			tailColor: m.tail
		}));
	}, []);
	return /* @__PURE__ */ import_jsx_runtime.jsx("group", { children: specs.map((spec, idx) => /* @__PURE__ */ import_jsx_runtime.jsx(SingleMeteor, { spec }, idx)) });
}
// src/components/scene/ChristmasTreeScene.tsx
var _projVec = new Vector3();
var _camDir = new Vector3();
var _toCard = new Vector3();
function InnerScene({ mode, photos, showPhotos, focusedPhotoId, handState, treeOffset, onSelectPhoto, onUserInteract, onClearFocus, pinchToggleTick, resetCameraTick }) {
	const treeOffsetRef = import_react.useRef(null);
	const treeGroupRef = import_react.useRef(null);
	const controlsRef = import_react.useRef(null);
	const morphRef = import_react.useRef(mode === "scattered" ? 1 : 0);
	const autoSpinRef = import_react.useRef(0);
	const handTiltXRef = import_react.useRef(0);
	const handTiltYRef = import_react.useRef(0);
	const worldGettersRef = import_react.useRef(/* @__PURE__ */ new Map());
	const lastPinchTickRef = import_react.useRef(pinchToggleTick);
	const lastResetTickRef = import_react.useRef(resetCameraTick);
	const resetAnimRef = import_react.useRef(false);
	const { camera } = useThree();
	const anchors = import_react.useMemo(() => generatePolaroidAnchors(photos.length), [photos.length]);
	const registerWorldGetter = import_react.useCallback((id, getter) => {
		worldGettersRef.current.set(id, getter);
	}, []);
	import_react.useEffect(() => {
		if (resetCameraTick !== lastResetTickRef.current) {
			lastResetTickRef.current = resetCameraTick;
			resetAnimRef.current = true;
		}
	}, [resetCameraTick]);
	import_react.useEffect(() => {
		if (pinchToggleTick === lastPinchTickRef.current) return;
		lastPinchTickRef.current = pinchToggleTick;
		if (focusedPhotoId !== null) {
			onClearFocus();
			return;
		}
		if (!showPhotos) return;
		camera.getWorldDirection(_camDir);
		let bestId = null;
		let bestScore = -1e400;
		for (const photo of photos) {
			const getter = worldGettersRef.current.get(photo.id);
			if (!getter) continue;
			const worldPos = getter();
			_projVec.copy(worldPos).project(camera);
			if (_projVec.z < -1 || _projVec.z > 1) continue;
			_toCard.subVectors(worldPos, camera.position);
			const dist = _toCard.length();
			const score = -Math.hypot(_projVec.x, _projVec.y) * 1.4 - dist * .08 + _toCard.normalize().dot(_camDir) * .5;
			if (score > bestScore) {
				bestScore = score;
				bestId = photo.id;
			}
		}
		if (bestId !== null) onSelectPhoto(bestId);
	}, [
		pinchToggleTick,
		focusedPhotoId,
		photos,
		showPhotos,
		camera,
		onSelectPhoto,
		onClearFocus
	]);
	useFrame((_, delta) => {
		const dt = Math.min(delta, .05);
		const targetMorph = mode === "scattered" ? 1 : 0;
		morphRef.current = MathUtils.damp(morphRef.current, targetMorph, 2.8, dt);
		if (resetAnimRef.current && controlsRef.current) {
			const goalPos = new Vector3(0, 1.35, 11.2);
			const goalTarget = new Vector3(0, .65, 0);
			camera.position.lerp(goalPos, 1 - Math.exp(-5 * dt));
			controlsRef.current.target.lerp(goalTarget, 1 - Math.exp(-5 * dt));
			controlsRef.current.update();
			if (camera.position.distanceTo(goalPos) < .05) resetAnimRef.current = false;
		}
		const offsetGrp = treeOffsetRef.current;
		if (offsetGrp) {
			offsetGrp.position.x = MathUtils.damp(offsetGrp.position.x, treeOffset.x, 5.5, dt);
			offsetGrp.position.y = MathUtils.damp(offsetGrp.position.y, treeOffset.y, 5.5, dt);
			offsetGrp.position.z = MathUtils.damp(offsetGrp.position.z, treeOffset.z, 5.5, dt);
		}
		const grp = treeGroupRef.current;
		if (!grp) return;
		const pauseSpin = focusedPhotoId !== null;
		if (handState.active && handState.handDetected) {
			const desiredYaw = handState.palmX * 1.45;
			const desiredPitch = MathUtils.clamp(-handState.palmY * .32, -.35, .35);
			handTiltYRef.current = MathUtils.damp(handTiltYRef.current, desiredYaw, 4, dt);
			handTiltXRef.current = MathUtils.damp(handTiltXRef.current, desiredPitch, 4, dt);
			if (!pauseSpin) {
				grp.rotation.y = autoSpinRef.current + handTiltYRef.current;
				grp.rotation.x = handTiltXRef.current;
			}
		} else {
			handTiltXRef.current = MathUtils.damp(handTiltXRef.current, 0, 3, dt);
			if (!pauseSpin) {
				autoSpinRef.current += dt * (mode === "scattered" ? .065 : .14);
				grp.rotation.y = MathUtils.damp(grp.rotation.y, autoSpinRef.current + handTiltYRef.current, 4, dt);
			}
			grp.rotation.x = handTiltXRef.current;
		}
	});
	return /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ import_jsx_runtime.jsx("color", {
			attach: "background",
			args: ["#01130e"]
		}),
		/* @__PURE__ */ import_jsx_runtime.jsx("fogExp2", {
			attach: "fog",
			args: ["#01130e", .036]
		}),
		/* @__PURE__ */ import_jsx_runtime.jsx("hemisphereLight", { args: [
			"#8bd4b5",
			"#0b211a",
			.72
		] }),
		/* @__PURE__ */ import_jsx_runtime.jsx("ambientLight", {
			intensity: .22,
			color: "#dcebe2"
		}),
		/* @__PURE__ */ import_jsx_runtime.jsx("directionalLight", {
			position: [
				6,
				11,
				7
			],
			intensity: 1.65,
			color: "#ffe8bf",
			castShadow: !isSoftwareWebGL,
			"shadow-mapSize-width": 1024,
			"shadow-mapSize-height": 1024,
			"shadow-bias": -5e-4
		}),
		/* @__PURE__ */ import_jsx_runtime.jsx("directionalLight", {
			position: [
				-7,
				4,
				-6
			],
			intensity: .75,
			color: "#4bb88b"
		}),
		/* @__PURE__ */ import_jsx_runtime.jsx("pointLight", {
			position: [
				0,
				1.2,
				4.5
			],
			intensity: 1.8,
			distance: 10,
			decay: 2,
			color: "#ffd995"
		}),
		/* @__PURE__ */ import_jsx_runtime.jsxs(Environment, {
			resolution: 256,
			frames: 1,
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsx(Lightformer, {
					form: "rect",
					intensity: 2.4,
					position: [
						0,
						6,
						4
					],
					rotation: [
						Math.PI / 3,
						0,
						0
					],
					scale: [
						10,
						6,
						1
					],
					color: "#fff1d2"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx(Lightformer, {
					form: "circle",
					intensity: 2,
					position: [
						8,
						2,
						-2
					],
					rotation: [
						0,
						-Math.PI / 2,
						0
					],
					scale: 6,
					color: "#ffd88c"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx(Lightformer, {
					form: "rect",
					intensity: 1.2,
					position: [
						-8,
						3,
						-4
					],
					rotation: [
						0,
						Math.PI / 2,
						0
					],
					scale: [
						8,
						8,
						1
					],
					color: "#3eb583"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx(Lightformer, {
					form: "ring",
					intensity: .9,
					position: [
						0,
						-4,
						0
					],
					rotation: [
						-Math.PI / 2,
						0,
						0
					],
					scale: 12,
					color: "#174a37"
				})
			]
		}),
		/* @__PURE__ */ import_jsx_runtime.jsx(BackgroundSnowfall, {}),
		/* @__PURE__ */ import_jsx_runtime.jsx(ShootingStars, {}),
		/* @__PURE__ */ import_jsx_runtime.jsx("group", {
			ref: treeOffsetRef,
			position: [
				treeOffset.x,
				treeOffset.y,
				treeOffset.z
			],
			children: /* @__PURE__ */ import_jsx_runtime.jsxs("group", {
				ref: treeGroupRef,
				onClick: (e) => {
					if (focusedPhotoId !== null && e.object.type === "Group") onClearFocus();
				},
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx(TreeParticles, { morphRef }),
					/* @__PURE__ */ import_jsx_runtime.jsx(SpiralGarlands, { morphRef }),
					/* @__PURE__ */ import_jsx_runtime.jsx(TreeOrnaments, { morphRef }),
					/* @__PURE__ */ import_jsx_runtime.jsx(GiftBoxes, { morphRef }),
					/* @__PURE__ */ import_jsx_runtime.jsx(TopStar, { morphRef }),
					/* @__PURE__ */ import_jsx_runtime.jsx(TreeFloor, { morphRef }),
					/* @__PURE__ */ import_jsx_runtime.jsx("group", { children: photos.map((photo, index) => {
						const anchor = anchors[index];
						if (!anchor) return null;
						return /* @__PURE__ */ import_jsx_runtime.jsx(PolaroidCard, {
							photo,
							anchor,
							morphRef,
							isFocused: focusedPhotoId === photo.id,
							visible: showPhotos,
							treeGroupRef,
							onSelect: onSelectPhoto,
							registerWorldGetter
						}, photo.id);
					}) })
				]
			})
		}),
		/* @__PURE__ */ import_jsx_runtime.jsx(OrbitControls, {
			ref: controlsRef,
			makeDefault: true,
			enableDamping: !isSoftwareWebGL,
			dampingFactor: .05,
			enablePan: false,
			minDistance: 5.2,
			maxDistance: 21,
			minPolarAngle: .28,
			maxPolarAngle: Math.PI * .56,
			target: [
				0,
				.65,
				0
			],
			onStart: () => {
				resetAnimRef.current = false;
				onUserInteract();
			}
		}),
		!isSoftwareWebGL && /* @__PURE__ */ import_jsx_runtime.jsxs(EffectComposer, {
			multisampling: 0,
			children: [/* @__PURE__ */ import_jsx_runtime.jsx(Bloom, {
				mipmapBlur: true,
				luminanceThreshold: .82,
				intensity: .78,
				radius: .62
			}), /* @__PURE__ */ import_jsx_runtime.jsx(Vignette, {
				eskil: false,
				offset: .28,
				darkness: .44
			})]
		})
	] });
}
function ChristmasTreeScene(props) {
	return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "relative w-full h-full bg-[#01130e]",
		children: /* @__PURE__ */ import_jsx_runtime.jsx(Canvas, {
			shadows: !isSoftwareWebGL,
			dpr: isSoftwareWebGL ? 1 : [1, 2],
			camera: {
				position: [
					0,
					1.35,
					11.2
				],
				fov: 44,
				near: .1,
				far: 100
			},
			gl: {
				antialias: !isSoftwareWebGL,
				toneMapping: 4,
				toneMappingExposure: 1.08,
				powerPreference: "high-performance"
			},
			onPointerMissed: () => {
				if (props.focusedPhotoId !== null) props.onClearFocus();
			},
			onCreated: ({ gl }) => {
				const canvas = gl.domElement;
				const handleLost = (e) => {
					e.preventDefault();
				};
				canvas.addEventListener("webglcontextlost", handleLost, false);
			},
			children: /* @__PURE__ */ import_jsx_runtime.jsx(InnerScene, { ...props })
		})
	});
}
// src/components/DockHUD.tsx
function DockHUD({ collapsed, onToggleCollapse, mode, onToggleMode, showPhotos, onTogglePhotos, autoPlayActive, panoramaCountdown, onToggleAutoPlay, onOpenManager, positionOpen, onTogglePosition, handState, onToggleCamera, isPlayingMusic, muted, trackLabel, onToggleMusic, onToggleMute, onResetView }) {
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "fixed bottom-4 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center max-w-[96vw] pointer-events-none",
		children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
			type: "button",
			onClick: onToggleCollapse,
			className: "pointer-events-auto mb-1.5 flex items-center gap-1.5 px-3 py-1 rounded-t-lg bg-[#031912]/85 border border-[#e8cf9b]/20 text-[11px] text-[#e8cf9b]/80 hover:text-[#f4ede0] transition-colors whitespace-nowrap shrink-0",
			children: collapsed ? /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx(ChevronUp, { className: "w-3.5 h-3.5" }), "展开控制栏"] }) : /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx(ChevronDown, { className: "w-3.5 h-3.5" }), "收起"] })
		}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
			className: `pointer-events-auto transition-all duration-200 ease-out origin-bottom ${collapsed ? "opacity-0 scale-95 translate-y-4 pointer-events-none h-0 overflow-hidden" : "opacity-100 scale-100 translate-y-0"}`,
			children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex items-center gap-1 px-2.5 py-2 rounded-xl bg-[#031912]/88 border border-[#e8cf9b]/22 shadow-2xl overflow-x-auto max-w-[96vw]",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: onToggleMode,
						className: `flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${mode === "scattered" ? "bg-[#e8cf9b] text-[#01130e]" : "text-[#f4ede0] hover:bg-white/8"}`,
						children: mode === "tree" ? /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx(Sparkles, { className: "w-3.5 h-3.5 text-[#e8cf9b]" }), "粒子散落"] }) : /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx(Trees, { className: "w-3.5 h-3.5" }), "聚合成树"] })
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("div", { className: "w-px h-5 bg-[#e8cf9b]/18 mx-0.5 shrink-0" }),
					/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: onTogglePhotos,
						className: "flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs text-[#f4ede0]/88 hover:text-[#e8cf9b] hover:bg-white/8 transition-colors whitespace-nowrap shrink-0",
						children: [showPhotos ? /* @__PURE__ */ import_jsx_runtime.jsx(Eye, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ import_jsx_runtime.jsx(EyeOff, { className: "w-3.5 h-3.5" }), showPhotos ? "隐藏照片" : "显示照片"]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: onToggleAutoPlay,
						className: `flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs transition-colors whitespace-nowrap shrink-0 ${autoPlayActive ? "bg-[#124a35] text-[#f4ede0]" : "text-[#f4ede0]/88 hover:text-[#e8cf9b] hover:bg-white/8"}`,
						children: [autoPlayActive ? /* @__PURE__ */ import_jsx_runtime.jsx(Pause, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Play, { className: "w-3.5 h-3.5" }), autoPlayActive ? "暂停轮播" : panoramaCountdown !== null ? `${panoramaCountdown}s 后轮播` : "自动轮播"]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: onOpenManager,
						className: "flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs text-[#f4ede0]/88 hover:text-[#e8cf9b] hover:bg-white/8 transition-colors whitespace-nowrap shrink-0",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Images, { className: "w-3.5 h-3.5" }), "照片与音乐"]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: onTogglePosition,
						className: `flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs transition-colors whitespace-nowrap shrink-0 ${positionOpen ? "bg-[#124a35] text-[#e8cf9b]" : "text-[#f4ede0]/88 hover:text-[#e8cf9b] hover:bg-white/8"}`,
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Move, { className: "w-3.5 h-3.5" }), "位置"]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: onToggleCamera,
						disabled: handState.loading,
						className: `flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs transition-colors whitespace-nowrap shrink-0 ${handState.active ? "bg-[#124a35] text-[#e8cf9b]" : "text-[#f4ede0]/88 hover:text-[#e8cf9b] hover:bg-white/8"} disabled:opacity-50`,
						children: [handState.active ? /* @__PURE__ */ import_jsx_runtime.jsx(CameraOff, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Camera, { className: "w-3.5 h-3.5" }), handState.loading ? "识别启动中" : handState.active ? "关闭手势" : "手势控制"]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: onResetView,
						title: "重置视角",
						className: "p-2 rounded-lg text-[#f4ede0]/72 hover:text-[#e8cf9b] hover:bg-white/8 transition-colors shrink-0",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(RotateCcw, { className: "w-3.5 h-3.5" })
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("div", { className: "w-px h-5 bg-[#e8cf9b]/18 mx-0.5 shrink-0" }),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-1 shrink-0 pl-0.5",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: onToggleMusic,
							title: isPlayingMusic ? "暂停音乐" : "播放音乐",
							className: "flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-xs text-[#e8cf9b] hover:bg-white/8 transition-colors whitespace-nowrap shrink-0",
							children: [isPlayingMusic ? /* @__PURE__ */ import_jsx_runtime.jsx(Pause, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Music, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "max-w-[96px] truncate",
								children: trackLabel
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							onClick: onToggleMute,
							title: muted ? "取消静音" : "静音",
							className: "p-2 rounded-lg text-[#f4ede0]/72 hover:text-[#e8cf9b] hover:bg-white/8 transition-colors shrink-0",
							children: muted ? /* @__PURE__ */ import_jsx_runtime.jsx(VolumeX, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Volume2, { className: "w-3.5 h-3.5" })
						})]
					})
				]
			})
		})]
	});
}
// src/components/FocusedCaptionBar.tsx
function FocusedCaptionBar({ photo, total, isLastPhoto, autoPlaying, onUpdateCaption, onReplaceImage, onPrev, onNext, onOpenEndingLetter, onClose, onEditFocusChange }) {
	const [editing, setEditing] = import_react.useState(false);
	const [draft, setDraft] = import_react.useState(photo.caption);
	const inputRef = import_react.useRef(null);
	const fileRef = import_react.useRef(null);
	import_react.useEffect(() => {
		setDraft(photo.caption);
		setEditing(false);
		onEditFocusChange(false);
	}, [
		photo.id,
		photo.caption,
		onEditFocusChange
	]);
	import_react.useEffect(() => {
		if (editing) {
			inputRef.current?.focus();
			inputRef.current?.select();
		}
	}, [editing]);
	const commit = () => {
		onUpdateCaption(photo.id, draft.trim() || photo.caption);
		setEditing(false);
		onEditFocusChange(false);
	};
	return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "fixed bottom-24 left-1/2 -translate-x-1/2 z-30 w-[min(560px,92vw)] pointer-events-auto",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "bg-[#031912]/90 border border-[#e8cf9b]/25 rounded-xl px-4 py-3 shadow-2xl",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center justify-between gap-3 mb-2",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-2 text-xs text-[#e8cf9b]/75 tabular-nums min-w-0",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
								className: "whitespace-nowrap",
								children: [
									String(photo.id).padStart(2, "0"),
									" / ",
									String(total).padStart(2, "0")
								]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								"aria-hidden": "true",
								children: "·"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "truncate",
								children: photo.filename
							}),
							autoPlaying && !editing && /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								"aria-hidden": "true",
								children: "·"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "whitespace-nowrap text-[#7ee0b4]",
								children: "轮播中"
							})] })
						]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-1 shrink-0",
						children: [
							isLastPhoto && onOpenEndingLetter && /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: onOpenEndingLetter,
								title: "展开结尾信纸",
								className: "flex items-center gap-1 px-2 py-1 rounded-lg bg-[#e8cf9b]/15 text-[#e8cf9b] hover:bg-[#e8cf9b]/25 text-xs transition-colors whitespace-nowrap shrink-0 mr-1",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(FileText, { className: "w-3.5 h-3.5" }), "信纸"]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: onPrev,
								title: "上一张",
								className: "p-1.5 rounded-lg text-[#f4ede0]/75 hover:text-[#e8cf9b] hover:bg-white/5 transition-colors",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(ChevronLeft, { className: "w-4 h-4" })
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: onNext,
								title: "下一张",
								className: "p-1.5 rounded-lg text-[#f4ede0]/75 hover:text-[#e8cf9b] hover:bg-white/5 transition-colors",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(ChevronRight, { className: "w-4 h-4" })
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => fileRef.current?.click(),
								title: "替换图片",
								className: "p-1.5 rounded-lg text-[#f4ede0]/75 hover:text-[#e8cf9b] hover:bg-white/5 transition-colors",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(ImagePlus, { className: "w-4 h-4" })
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: onClose,
								title: "放回圣诞树",
								className: "p-1.5 rounded-lg text-[#f4ede0]/75 hover:text-[#e8cf9b] hover:bg-white/5 transition-colors",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(X, { className: "w-4 h-4" })
							})
						]
					})]
				}),
				editing ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("input", {
						ref: inputRef,
						type: "text",
						value: draft,
						maxLength: 40,
						onChange: (e) => setDraft(e.target.value),
						onKeyDown: (e) => {
							if (e.key === "Enter") commit();
							if (e.key === "Escape") {
								setDraft(photo.caption);
								setEditing(false);
								onEditFocusChange(false);
							}
						},
						onBlur: commit,
						placeholder: "输入照片文字说明...",
						className: "flex-1 bg-[#01130e] border border-[#e8cf9b]/45 rounded-lg px-3 py-1.5 text-sm text-[#f4ede0] placeholder:text-[#f4ede0]/35 outline-none focus:border-[#e8cf9b]"
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onMouseDown: (e) => e.preventDefault(),
						onClick: commit,
						className: "px-3 py-1.5 rounded-lg bg-[#e8cf9b] text-[#01130e] text-xs font-medium hover:bg-[#f2dfb0] transition-colors flex items-center gap-1 whitespace-nowrap shrink-0",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-3.5 h-3.5" }), "保存"]
					})]
				}) : /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "button",
					onClick: () => {
						setEditing(true);
						onEditFocusChange(true);
					},
					className: "w-full flex items-center justify-between gap-3 text-left px-2.5 py-1.5 -mx-1 rounded-lg hover:bg-white/5 transition-colors group",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: "text-[15px] text-[#f4ede0] tracking-wide truncate",
						style: { fontFamily: "var(--font-display)" },
						children: photo.caption
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
						className: "flex items-center gap-1 text-xs text-[#e8cf9b]/70 group-hover:text-[#e8cf9b] whitespace-nowrap shrink-0",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Pencil, { className: "w-3.5 h-3.5" }), "编辑文字"]
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("input", {
					ref: fileRef,
					type: "file",
					accept: "image/*",
					className: "hidden",
					onChange: (e) => {
						const f = e.target.files?.[0];
						if (f) onReplaceImage(photo.id, f);
						e.target.value = "";
					}
				})
			]
		})
	});
}
// src/components/PhotoManagerDrawer.tsx
function PhotoManagerDrawer({ open, onClose, photos, onFocusPhoto, onUpdateCaption, onReplaceImage, onResetPhoto, onResetAll, musicName, isCustomMusic, onUploadMusic, onResetMusic, onReplayLetter, onOpenEndingLetter, isOwnerSignedIn, ownerEmail, cloudStatus, cloudMessage, onPublishToCloud, onSignOutCloud }) {
	const musicInputRef = import_react.useRef(null);
	if (!open) return null;
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "fixed inset-0 z-40 flex justify-end pointer-events-auto",
		children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
			className: "absolute inset-0 bg-black/50",
			onClick: onClose
		}), /* @__PURE__ */ import_jsx_runtime.jsxs("aside", {
			className: "relative z-10 w-full max-w-[440px] h-full bg-[#021710] border-l border-[#e8cf9b]/20 flex flex-col shadow-2xl",
			children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex items-center justify-between px-5 py-4 border-b border-[#e8cf9b]/15",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
					className: "text-xl text-[#f4ede0] tracking-wide",
					style: { fontFamily: "var(--font-display)" },
					children: "照片与音乐管理"
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
					className: "text-xs text-[#e8cf9b]/65 mt-0.5",
					children: [
						"修改实时保存到浏览器本地 · 共 ",
						photos.length,
						" 张拍立得"
					]
				})] }), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
					type: "button",
					onClick: onClose,
					className: "p-2 rounded-lg text-[#f4ede0]/70 hover:text-[#f4ede0] hover:bg-white/8 transition-colors",
					title: "关闭",
					children: /* @__PURE__ */ import_jsx_runtime.jsx(X, { className: "w-4 h-4" })
				})]
			}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex-1 overflow-y-auto custom-scrollbar px-5 py-4 space-y-6",
				children: [
					onPublishToCloud && /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
						className: "p-3.5 rounded-xl bg-[#041f16] border border-[#e8cf9b]/25",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center justify-between gap-2 mb-1.5",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center gap-2 text-sm text-[#e8cf9b] font-medium",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(Cloud, { className: "w-4 h-4" }), "云端保存（共享给好友）"]
								}), isOwnerSignedIn && onSignOutCloud && /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									onClick: onSignOutCloud,
									className: "text-[11px] text-[#f4ede0]/55 hover:text-[#e8cf9b] transition-colors flex items-center gap-1",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(LogOut, { className: "w-3 h-3" }), "退出"]
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-[11px] text-[#f4ede0]/62 leading-relaxed mb-3",
								children: isOwnerSignedIn ? `已登录（${ownerEmail ?? ""}），之后的修改会自动同步，也可点击下方立即发布全部照片与信纸。` : "登录创建者 Google 账号并点击同步，其他人打开分享链接即可看到你替换的照片、所有文字和结尾信纸。"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								disabled: cloudStatus === "syncing",
								onClick: onPublishToCloud,
								className: "w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#e8cf9b] text-[#01130e] text-xs font-medium hover:bg-[#f2dfb0] disabled:opacity-60 transition-colors",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Cloud, { className: "w-3.5 h-3.5" }), cloudStatus === "syncing" ? "正在同步到云端..." : isOwnerSignedIn ? "立即同步全部内容到云端" : "登录并保存发布到云端"]
							}),
							cloudMessage && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: `mt-2 text-[11px] ${cloudStatus === "error" ? "text-[#f29e9e]" : "text-[#7ee0b4]"}`,
								children: cloudMessage
							})
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
						className: "pb-5 border-b border-[#e8cf9b]/15",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center justify-between mb-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center gap-2 text-sm text-[#e8cf9b] font-medium",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(Music, { className: "w-4 h-4" }), "背景音乐"]
								}), isCustomMusic && /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									onClick: onResetMusic,
									className: "text-xs text-[#f4ede0]/60 hover:text-[#e8cf9b] transition-colors flex items-center gap-1",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(RotateCcw, { className: "w-3 h-3" }), "恢复默认"]
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs text-[#f4ede0]/80 truncate mb-3",
								children: musicName
							}),
							!isCustomMusic && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-[11px] text-[#f4ede0]/50 mb-3 leading-relaxed",
								children: "默认曲目：郭一凡《有我呢》（已内置上传音频），也可上传本地 MP3 / WAV / M4A 文件替换播放。"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: () => musicInputRef.current?.click(),
								className: "w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-[#e8cf9b]/35 text-xs text-[#e8cf9b] hover:bg-[#e8cf9b]/10 transition-colors",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Upload, { className: "w-3.5 h-3.5" }), "上传并替换背景音乐"]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("input", {
								ref: musicInputRef,
								type: "file",
								accept: "audio/*",
								className: "hidden",
								onChange: (e) => {
									const file = e.target.files?.[0];
									if (file) onUploadMusic(file);
									e.target.value = "";
								}
							}),
							onReplayLetter && /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: onReplayLetter,
								className: "mt-2.5 w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-[#e8cf9b]/18 text-xs text-[#f4ede0]/75 hover:text-[#e8cf9b] hover:bg-white/5 transition-colors",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Mail, { className: "w-3.5 h-3.5" }), "重看信封开场（给Annie的一封信）"]
							}),
							onOpenEndingLetter && /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: onOpenEndingLetter,
								className: "mt-2 w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-[#e8cf9b]/25 text-xs text-[#e8cf9b]/90 hover:bg-[#e8cf9b]/10 transition-colors",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(FileText, { className: "w-3.5 h-3.5" }), "查看 / 编辑结尾信纸"]
							})
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
						className: "space-y-3",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "text-sm text-[#e8cf9b] font-medium",
								children: "拍立得照片列表"
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: onResetAll,
								className: "text-xs text-[#f4ede0]/55 hover:text-[#e8cf9b] transition-colors flex items-center gap-1",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(RotateCcw, { className: "w-3 h-3" }), "全部恢复默认"]
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "space-y-2.5",
							children: photos.map((photo) => {
								const src = photo.customUrl || photo.defaultUrl;
								return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex gap-3 p-2.5 rounded-xl bg-[#041f16] border border-[#e8cf9b]/12",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										onClick: () => {
											onFocusPhoto(photo.id);
											onClose();
										},
										title: "在圣诞树上放大查看",
										className: "relative w-16 h-16 rounded-md overflow-hidden bg-[#0a2d21] shrink-0 group",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("img", {
											src,
											alt: photo.caption,
											referrerPolicy: "no-referrer",
											className: "w-full h-full object-cover"
										}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity",
											children: /* @__PURE__ */ import_jsx_runtime.jsx(Eye, { className: "w-4 h-4 text-[#f4ede0]" })
										})]
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex-1 min-w-0 flex flex-col justify-between gap-1.5",
										children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "flex items-center justify-between gap-2 text-[11px] text-[#e8cf9b]/65 tabular-nums",
											children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: [
												String(photo.id).padStart(2, "0"),
												" · ",
												photo.filename
											] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
												className: "flex items-center gap-1.5",
												children: [/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
													className: "cursor-pointer hover:text-[#e8cf9b] transition-colors flex items-center gap-0.5",
													children: [
														/* @__PURE__ */ import_jsx_runtime.jsx(ImagePlus, { className: "w-3 h-3" }),
														/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "换图" }),
														/* @__PURE__ */ import_jsx_runtime.jsx("input", {
															type: "file",
															accept: "image/*",
															className: "hidden",
															onChange: (e) => {
																const f = e.target.files?.[0];
																if (f) onReplaceImage(photo.id, f);
																e.target.value = "";
															}
														})
													]
												}), photo.customUrl && /* @__PURE__ */ import_jsx_runtime.jsx("button", {
													type: "button",
													onClick: () => onResetPhoto(photo.id),
													title: "恢复默认图片",
													className: "hover:text-[#e8cf9b] transition-colors",
													children: /* @__PURE__ */ import_jsx_runtime.jsx(RotateCcw, { className: "w-3 h-3" })
												})]
											})]
										}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
											type: "text",
											value: photo.caption,
											maxLength: 40,
											onChange: (e) => onUpdateCaption(photo.id, e.target.value),
											placeholder: "写下一句回忆...",
											className: "w-full bg-[#01130e] border border-[#e8cf9b]/20 rounded-md px-2.5 py-1.5 text-xs text-[#f4ede0] placeholder:text-[#f4ede0]/30 outline-none focus:border-[#e8cf9b]/60"
										})]
									})]
								}, photo.id);
							})
						})]
					})
				]
			})]
		})]
	});
}
// src/components/GesturePreview.tsx
var GESTURE_LABELS = {
	none: "移动手掌控制旋转",
	open_palm: "张开手掌 · 粒子散落",
	closed_fist: "握拳 · 聚合成树",
	pinch: "捏合 · 放大/收回照片",
	point: "移动手掌控制旋转"
};
function GesturePreview({ handState, videoRef, overlayRef, onClose, onDismissError }) {
	return /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: `fixed z-30 transition-opacity duration-200 ${handState.active ? "top-5 right-5 opacity-100 pointer-events-auto" : "-left-[9999px] top-0 opacity-0 pointer-events-none"}`,
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "bg-[#031912]/90 border border-[#e8cf9b]/30 rounded-xl overflow-hidden shadow-2xl w-[196px]",
			children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "relative w-full h-[132px] bg-[#01130e]",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("video", {
						ref: videoRef,
						playsInline: true,
						muted: true,
						className: "w-full h-full object-cover scale-x-[-1] opacity-80"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("canvas", {
						ref: overlayRef,
						width: 196,
						height: 132,
						className: "absolute inset-0 w-full h-full pointer-events-none"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: onClose,
						title: "关闭手势识别",
						className: "absolute top-1.5 right-1.5 p-1 rounded-md bg-black/55 text-[#f4ede0]/85 hover:text-[#e8cf9b] transition-colors",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(X, { className: "w-3.5 h-3.5" })
					})
				]
			}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "px-2.5 py-2 text-[11px] text-[#e8cf9b]/90 flex flex-col gap-0.5",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
					className: "font-medium truncate",
					children: handState.handDetected ? GESTURE_LABELS[handState.gesture] : "未检测到手部"
				}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
					className: "text-[10px] text-[#f4ede0]/50",
					children: "张开散落 · 握拳成树 · 捏合看图"
				})]
			})]
		})
	}), handState.error && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "fixed top-5 right-5 z-40 max-w-[300px] bg-[#2a1216]/95 border border-[#e8cf9b]/30 rounded-xl px-4 py-3 shadow-2xl pointer-events-auto",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "flex items-start justify-between gap-2",
			children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
				className: "text-xs font-medium text-[#f6d6d6] mb-1",
				children: "手势摄像头提示"
			}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
				className: "text-xs text-[#f4ede0]/80 leading-relaxed",
				children: handState.error
			})] }), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
				type: "button",
				onClick: onDismissError,
				className: "p-1 text-[#f4ede0]/60 hover:text-[#f4ede0]",
				children: /* @__PURE__ */ import_jsx_runtime.jsx(X, { className: "w-3.5 h-3.5" })
			})]
		})
	})] });
}
// src/components/SceneErrorBoundary.tsx
var SceneErrorBoundary = class extends import_react.Component {
	constructor(..._args) {
		super(..._args);
		this.state = { hasError: false };
	}
	static getDerivedStateFromError() {
		return { hasError: true };
	}
	componentDidCatch(_error, _info) {}
	render() {
		if (this.state.hasError) return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "w-full h-full flex flex-col items-center justify-center bg-[#01130e] text-[#f4ede0] px-6 text-center",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
					className: "text-2xl text-[#e8cf9b] mb-3",
					style: { fontFamily: "var(--font-display)" },
					children: "3D 场景初始化遇到问题"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "text-sm text-[#f4ede0]/70 max-w-md mb-6",
					children: "当前浏览器可能暂时无法创建 WebGL 上下文，请尝试刷新页面或开启硬件加速。"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("button", {
					type: "button",
					onClick: () => window.location.reload(),
					className: "px-5 py-2 rounded-lg bg-[#e8cf9b] text-[#01130e] text-sm font-medium hover:bg-[#f2dfb0] transition-colors",
					children: "重新加载页面"
				})
			]
		});
		return this.props.children;
	}
};
var firebase_applet_config_default = {
	projectId: "gen-lang-client-0274519187",
	appId: "1:402917194775:web:393b029acde7ac1d3b7052",
	apiKey: "AIzaSyDePZ1Fm-tDq4KtAjR7IKjijJ-wcZ_J_Cw",
	authDomain: "gen-lang-client-0274519187.firebaseapp.com",
	firestoreDatabaseId: "ai-studio-c7caef76-9ef1-4ae2-9817-b85f0b9924e8",
	storageBucket: "gen-lang-client-0274519187.firebasestorage.app",
	messagingSenderId: "402917194775",
	measurementId: "",
	oAuthClientId: "402917194775-p7s1q3osgjtt8ahe2vg778f9h7nqjo0l.apps.googleusercontent.com",
	recaptchaSiteKey: ""
};
var app = initializeApp(firebase_applet_config_default);
var db = getFirestore(app, firebase_applet_config_default.firestoreDatabaseId);
var auth = getAuth(app);
var OperationType = /* @__PURE__ */ function(OperationType) {
	OperationType["CREATE"] = "create";
	OperationType["UPDATE"] = "update";
	OperationType["DELETE"] = "delete";
	OperationType["LIST"] = "list";
	OperationType["GET"] = "get";
	OperationType["WRITE"] = "write";
	return OperationType;
}({});
function handleFirestoreError(error, operationType, path) {
	const errInfo = {
		error: error instanceof Error ? error.message : String(error),
		authInfo: {
			userId: auth.currentUser?.uid,
			email: auth.currentUser?.email,
			emailVerified: auth.currentUser?.emailVerified,
			isAnonymous: auth.currentUser?.isAnonymous,
			tenantId: auth.currentUser?.tenantId,
			providerInfo: auth.currentUser?.providerData?.map((provider) => ({
				providerId: provider.providerId,
				email: provider.email
			})) || []
		},
		operationType,
		path
	};
	console.error("Firestore Error: ", JSON.stringify(errInfo));
	throw new Error(JSON.stringify(errInfo));
}
async function testConnection() {
	try {
		await getDocFromServer(Ye(db, "treeMeta", "shared"));
	} catch (error) {
		if (error instanceof Error && error.message.includes("the client is offline")) console.error("Please check your Firebase configuration.");
	}
}
testConnection();
// src/utils/cloudSync.ts
var META_COLLECTION = "treeMeta";
var META_DOC_ID = "shared";
var PHOTOS_COLLECTION = "treePhotos";
var MAX_IMAGE_DATA_URL_LEN = 68e4;
function isVerifiedOwner(user) {
	return Boolean(user && user.emailVerified && user.email && user.email.toLowerCase() === "yixun0091@gmail.com".toLowerCase());
}
async function signInOwnerWithGoogle() {
	const provider = new GoogleAuthProvider();
	provider.setCustomParameters({ prompt: "select_account" });
	return (await signInWithPopup(auth, provider)).user;
}
async function signOutOwner() {
	await signOut(auth);
}
function loadImgFromSrc(src) {
	return new Promise((resolve, reject) => {
		const img = new Image();
		img.onload = () => resolve(img);
		img.onerror = (err) => reject(err);
		img.src = src;
	});
}
function readFileAsDataUrl(file) {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onload = () => {
			if (typeof reader.result === "string") resolve(reader.result);
			else reject(/* @__PURE__ */ new Error("Failed to read image file"));
		};
		reader.onerror = (err) => reject(err);
		reader.readAsDataURL(file);
	});
}
/**
* Compresses any uploaded photo File or raw data URL into a crisp JPEG data URL
* guaranteed to fit comfortably inside Firestore's 1 MB document limit.
*/
async function compressImageToDataUrl(source) {
	const img = await loadImgFromSrc(typeof source === "string" ? source : await readFileAsDataUrl(source));
	let maxDim = 920;
	let quality = .8;
	let dataUrl = "";
	for (let attempt = 0; attempt < 5; attempt++) {
		const iw = img.naturalWidth || img.width;
		const ih = img.naturalHeight || img.height;
		const scale = Math.min(1, maxDim / Math.max(iw, ih, 1));
		const tw = Math.max(1, Math.round(iw * scale));
		const th = Math.max(1, Math.round(ih * scale));
		const canvas = document.createElement("canvas");
		canvas.width = tw;
		canvas.height = th;
		const ctx = canvas.getContext("2d");
		if (!ctx) break;
		ctx.fillStyle = "#141414";
		ctx.fillRect(0, 0, tw, th);
		ctx.drawImage(img, 0, 0, tw, th);
		dataUrl = canvas.toDataURL("image/jpeg", quality);
		if (dataUrl.length <= MAX_IMAGE_DATA_URL_LEN) return dataUrl;
		maxDim = Math.round(maxDim * .78);
		quality = Math.max(.5, quality - .1);
	}
	return dataUrl.slice(0, MAX_IMAGE_DATA_URL_LEN);
}
/**
* Public read called once on boot so any visitor opening the shared website link
* immediately sees the owner's saved photos, captions, title, and ending letter.
*/
async function fetchSharedTreeData() {
	const result = {
		hasMeta: false,
		photoOverrides: {}
	};
	try {
		const metaSnap = await getDoc(Ye(db, META_COLLECTION, META_DOC_ID));
		if (metaSnap.exists()) {
			const data = metaSnap.data();
			result.hasMeta = true;
			if (typeof data.titleText === "string" && data.titleText.trim()) result.titleText = data.titleText;
			result.endingLetter = {
				salutation: typeof data.letterSalutation === "string" ? data.letterSalutation : "",
				body: typeof data.letterBody === "string" ? data.letterBody : "",
				signature: typeof data.letterSignature === "string" ? data.letterSignature : "",
				dateText: typeof data.letterDateText === "string" ? data.letterDateText : ""
			};
		}
	} catch (error) {
		handleFirestoreError(error, OperationType.GET, `${META_COLLECTION}/${META_DOC_ID}`);
	}
	try {
		const photosQuery = query(collection(db, PHOTOS_COLLECTION), where("photoId", ">=", 1), where("photoId", "<=", 30), limit(30));
		(await getDocs(photosQuery)).forEach((docSnap) => {
			const d = docSnap.data();
			if (typeof d.photoId === "number") result.photoOverrides[d.photoId] = {
				caption: typeof d.caption === "string" ? d.caption : "",
				subtitle: typeof d.subtitle === "string" ? d.subtitle : "",
				imageDataUrl: typeof d.imageDataUrl === "string" ? d.imageDataUrl : ""
			};
		});
	} catch (error) {
		handleFirestoreError(error, OperationType.LIST, PHOTOS_COLLECTION);
	}
	return result;
}
async function publishTreeMeta(params) {
	const user = auth.currentUser;
	if (!isVerifiedOwner(user) || !user) return;
	const refPath = `${META_COLLECTION}/${META_DOC_ID}`;
	const docRef = Ye(db, META_COLLECTION, META_DOC_ID);
	const payload = {
		titleText: params.titleText.slice(0, 60),
		letterSalutation: params.endingLetter.salutation.slice(0, 40),
		letterBody: params.endingLetter.body.slice(0, 1200),
		letterSignature: params.endingLetter.signature.slice(0, 32),
		letterDateText: params.endingLetter.dateText.slice(0, 32),
		ownerUid: user.uid,
		updatedAt: serverTimestamp()
	};
	try {
		await setDoc(docRef, payload);
	} catch (error) {
		handleFirestoreError(error, OperationType.WRITE, refPath);
	}
}
async function publishTreePhoto(photo) {
	const user = auth.currentUser;
	if (!isVerifiedOwner(user) || !user) return;
	let safeDataUrl = "";
	if (photo.customUrl) {
		if (photo.customUrl.length > MAX_IMAGE_DATA_URL_LEN) safeDataUrl = await compressImageToDataUrl(photo.customUrl);
		else if (photo.customUrl.startsWith("data:image/jpeg;base64,") || photo.customUrl.startsWith("data:image/png;base64,") || photo.customUrl.startsWith("data:image/webp;base64,")) safeDataUrl = photo.customUrl;
		else safeDataUrl = await compressImageToDataUrl(photo.customUrl);
	}
	const refPath = `${PHOTOS_COLLECTION}/${photo.id}`;
	const docRef = Ye(db, PHOTOS_COLLECTION, String(photo.id));
	const payload = {
		photoId: Math.round(photo.id),
		caption: photo.caption.slice(0, 60),
		subtitle: photo.subtitle.slice(0, 60),
		imageDataUrl: safeDataUrl,
		ownerUid: user.uid,
		updatedAt: serverTimestamp()
	};
	try {
		await setDoc(docRef, payload);
	} catch (error) {
		handleFirestoreError(error, OperationType.WRITE, refPath);
	}
}
async function publishAllToCloud(params) {
	await publishTreeMeta({
		titleText: params.titleText,
		endingLetter: params.endingLetter
	});
	for (const photo of params.photos) await publishTreePhoto(photo);
}
// src/components/PositionPopover.tsx
function PositionPopover({ open, onClose, treeOffset, onChangeTreeOffset, onResetTreeOffset, titlePlacement, onChangeTitlePlacement, onResetTitlePlacement }) {
	if (!open) return null;
	return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "fixed bottom-24 left-1/2 -translate-x-1/2 z-30 w-[min(380px,92vw)] pointer-events-auto",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "bg-[#031912]/94 border border-[#e8cf9b]/28 rounded-xl px-4 py-3.5 shadow-2xl space-y-3.5",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center justify-between border-b border-[#e8cf9b]/15 pb-2",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
						className: "text-sm text-[#e8cf9b] tracking-wide",
						style: { fontFamily: "var(--font-display)" },
						children: "调整圣诞树与标题位置"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: onClose,
						title: "关闭",
						className: "p-1 rounded-md text-[#f4ede0]/65 hover:text-[#f4ede0] hover:bg-white/8 transition-colors",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(X, { className: "w-3.5 h-3.5" })
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "space-y-2.5",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "text-xs text-[#f4ede0]/85 font-medium",
								children: "3D 圣诞树位置"
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: onResetTreeOffset,
								className: "text-[11px] text-[#e8cf9b]/75 hover:text-[#e8cf9b] flex items-center gap-1 transition-colors",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(RotateCcw, { className: "w-3 h-3" }), "复位"]
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
							className: "flex items-center gap-3 text-[11px] text-[#e8cf9b]/80",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "w-10 shrink-0",
									children: "左右 X"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("input", {
									type: "range",
									min: -4.5,
									max: 4.5,
									step: .05,
									value: treeOffset.x,
									onChange: (e) => onChangeTreeOffset({
										...treeOffset,
										x: Number(e.target.value)
									}),
									className: "flex-1 gold-slider"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "w-10 text-right tabular-nums text-[#f4ede0]/80",
									children: treeOffset.x.toFixed(1)
								})
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
							className: "flex items-center gap-3 text-[11px] text-[#e8cf9b]/80",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "w-10 shrink-0",
									children: "上下 Y"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("input", {
									type: "range",
									min: -2.2,
									max: 2.6,
									step: .05,
									value: treeOffset.y,
									onChange: (e) => onChangeTreeOffset({
										...treeOffset,
										y: Number(e.target.value)
									}),
									className: "flex-1 gold-slider"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "w-10 text-right tabular-nums text-[#f4ede0]/80",
									children: treeOffset.y.toFixed(1)
								})
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
							className: "flex items-center gap-3 text-[11px] text-[#e8cf9b]/80",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "w-10 shrink-0",
									children: "前后 Z"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("input", {
									type: "range",
									min: -5,
									max: 3.5,
									step: .05,
									value: treeOffset.z,
									onChange: (e) => onChangeTreeOffset({
										...treeOffset,
										z: Number(e.target.value)
									}),
									className: "flex-1 gold-slider"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "w-10 text-right tabular-nums text-[#f4ede0]/80",
									children: treeOffset.z.toFixed(1)
								})
							]
						})
					]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "pt-2.5 border-t border-[#e8cf9b]/15 space-y-2",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "text-xs text-[#f4ede0]/85 font-medium",
								children: "标题文字与位置"
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: onResetTitlePlacement,
								className: "text-[11px] text-[#e8cf9b]/75 hover:text-[#e8cf9b] flex items-center gap-1 transition-colors",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(RotateCcw, { className: "w-3 h-3" }), "复位"]
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("input", {
							type: "text",
							value: titlePlacement.text,
							maxLength: 24,
							onChange: (e) => onChangeTitlePlacement({
								...titlePlacement,
								text: e.target.value
							}),
							placeholder: "输入标题文字...",
							className: "w-full bg-[#01130e] border border-[#e8cf9b]/25 rounded-lg px-2.5 py-1.5 text-xs text-[#f4ede0] placeholder:text-[#f4ede0]/30 outline-none focus:border-[#e8cf9b]/60"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-[11px] text-[#f4ede0]/55",
							children: "可直接用鼠标按住屏幕上的标题文字拖动到任意位置，修改会自动保存。"
						})
					]
				})
			]
		})
	});
}
// src/components/LetterIntroOverlay.tsx
function LetterIntroOverlay({ onBeginOpen, onOpened }) {
	const [stage, setStage] = import_react.useState("sealed");
	const [tearProgress, setTearProgress] = import_react.useState(0);
	const [sparks, setSparks] = import_react.useState([]);
	const trackRef = import_react.useRef(null);
	const progressRef = import_react.useRef(0);
	const lastXRef = import_react.useRef(null);
	const openedRef = import_react.useRef(false);
	const sparkIdRef = import_react.useRef(1);
	const timeoutsRef = import_react.useRef([]);
	const backdropFlakes = import_react.useMemo(() => Array.from({ length: 34 }, (_, i) => {
		const seed = (i * 9301 + 49297) % 233280;
		const r1 = seed / 233280;
		const r2 = (seed * 7 + 131) % 233280 / 233280;
		const r3 = (seed * 13 + 73) % 233280 / 233280;
		return {
			id: i,
			left: `${(r1 * 100).toFixed(2)}%`,
			size: 1.8 + r2 * 3.4,
			duration: `${(10 + r3 * 12).toFixed(1)}s`,
			delay: `${(-r2 * 18).toFixed(1)}s`,
			gold: i % 4 === 0
		};
	}), []);
	import_react.useEffect(() => {
		return () => {
			timeoutsRef.current.forEach((id) => window.clearTimeout(id));
		};
	}, []);
	const spawnSparks = import_react.useCallback((xPct, count = 4) => {
		const batch = Array.from({ length: count }, (_, idx) => {
			const id = sparkIdRef.current++;
			const angle = (Math.random() - .5) * Math.PI * 1.4 - Math.PI * .5;
			const dist = 16 + Math.random() * 30;
			return {
				id,
				xPct: Math.max(2, Math.min(98, xPct + (idx - count / 2) * 1.5)),
				dx: Math.cos(angle) * dist,
				dy: Math.sin(angle) * dist,
				size: 3 + Math.random() * 3.5
			};
		});
		setSparks((prev) => [...prev.slice(-26), ...batch]);
	}, []);
	const triggerOpen = import_react.useCallback(() => {
		if (openedRef.current) return;
		openedRef.current = true;
		progressRef.current = 1;
		setTearProgress(1);
		spawnSparks(50, 12);
		setStage("opening");
		onBeginOpen();
		const t1 = window.setTimeout(() => {
			setStage("exiting");
		}, 980);
		const t2 = window.setTimeout(() => {
			onOpened();
		}, 1580);
		timeoutsRef.current.push(t1, t2);
	}, [
		onBeginOpen,
		onOpened,
		spawnSparks
	]);
	const updateTearFromPointer = import_react.useCallback((clientX, isSweep) => {
		if (openedRef.current || !trackRef.current) return;
		const rect = trackRef.current.getBoundingClientRect();
		if (rect.width <= 0) return;
		const xRatio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
		if (lastXRef.current === null) {
			lastXRef.current = xRatio;
			if (isSweep) {
				const bump = Math.max(progressRef.current, Math.min(.28, xRatio * .4));
				progressRef.current = bump;
				setTearProgress(bump);
				spawnSparks(xRatio * 100, 2);
			}
			return;
		}
		const delta = Math.abs(xRatio - lastXRef.current);
		lastXRef.current = xRatio;
		if (delta > .004) {
			const next = Math.min(1, Math.max(progressRef.current + delta * 1.15, xRatio > .12 ? xRatio * .92 : progressRef.current));
			progressRef.current = next;
			setTearProgress(next);
			if (delta > .025) spawnSparks(xRatio * 100, 3);
			if (next >= .68) triggerOpen();
		}
	}, [spawnSparks, triggerOpen]);
	const handleTrackPointerMove = (e) => {
		if (openedRef.current) return;
		updateTearFromPointer(e.clientX, true);
	};
	const handleTrackPointerDown = (e) => {
		if (openedRef.current) return;
		e.currentTarget.setPointerCapture?.(e.pointerId);
		lastXRef.current = null;
		updateTearFromPointer(e.clientX, true);
	};
	const handleTrackPointerLeave = () => {
		lastXRef.current = null;
	};
	const isOpening = stage === "opening" || stage === "exiting";
	const isExiting = stage === "exiting";
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: `fixed inset-0 z-50 flex flex-col items-center justify-center px-4 select-none transition-opacity duration-600 ease-out ${isExiting ? "opacity-0 pointer-events-none" : "opacity-100"}`,
		style: { background: "radial-gradient(ellipse 70% 60% at 50% 48%, rgba(16, 62, 45, 0.92) 0%, rgba(3, 25, 18, 0.96) 52%, rgba(1, 14, 10, 0.98) 100%)" },
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "pointer-events-none absolute inset-0 overflow-hidden",
				children: backdropFlakes.map((flake) => /* @__PURE__ */ import_jsx_runtime.jsx("span", {
					style: {
						left: flake.left,
						width: `${flake.size}px`,
						height: `${flake.size}px`,
						backgroundColor: flake.gold ? "#e8cf9b" : "#f4ede0",
						boxShadow: flake.gold ? "0 0 8px rgba(232, 207, 155, 0.65)" : "0 0 6px rgba(244, 237, 224, 0.45)",
						animation: `letterSnowDrift ${flake.duration} linear ${flake.delay} infinite`
					},
					className: "absolute top-0 rounded-full opacity-0"
				}, flake.id))
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: `pointer-events-none absolute w-[min(90vw,540px)] h-[360px] rounded-full transition-all duration-700 ${isOpening ? "scale-125 opacity-65" : "scale-100 opacity-35"}`,
				style: { background: "radial-gradient(circle, rgba(232, 207, 155, 0.32) 0%, rgba(212, 175, 90, 0.08) 48%, rgba(1, 19, 14, 0) 76%)" }
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: `relative w-full max-w-[490px] transition-transform duration-700 ease-out ${isExiting ? "scale-105 -translate-y-6" : "scale-100"}`,
				style: {
					perspective: "1300px",
					animation: stage === "sealed" ? "letterEnvelopeFloat 5.2s ease-in-out infinite" : "none"
				},
				children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "relative w-full aspect-[1.46/1] min-h-[245px]",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "absolute inset-0 rounded-[10px] shadow-[0_28px_80px_rgba(0,0,0,0.68),0_0_0_1px_rgba(212,175,90,0.32)]",
							style: { background: "linear-gradient(155deg, #e7d9be 0%, #dac7a4 58%, #cfb88f 100%)" }
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: `absolute left-[6%] right-[6%] top-[10%] bottom-[8%] rounded-[6px] flex flex-col items-center justify-center px-6 text-center shadow-[0_10px_28px_rgba(28,18,8,0.18)] border border-[#d6c29d]/80 transition-all duration-700 ease-out ${isOpening ? "-translate-y-[42%] opacity-100 scale-[1.02] z-30" : "translate-y-2 opacity-90 z-10"}`,
							style: { background: "repeating-linear-gradient(to bottom, #fdf9f0 0px, #fdf9f0 27px, rgba(188,158,108,0.18) 28px)" },
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx(Sparkles, { className: "w-4 h-4 text-[#c29742] mb-2" }),
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xl sm:text-2xl text-[#3c2d1d] tracking-[0.08em]",
									style: { fontFamily: "var(--font-display)" },
									children: "亲爱的 Annie"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "mt-2 text-xs sm:text-[13px] leading-relaxed text-[#6b5339] tracking-[0.05em]",
									children: [
										"愿这棵星河圣诞树与每一张照片",
										/* @__PURE__ */ import_jsx_runtime.jsx("br", {}),
										"替我珍藏所有闪闪发光的冬夜回忆"
									]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "mt-3 text-[11px] tracking-[0.22em] text-[#a78038]",
									children: "MERRY CHRISTMAS"
								})
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "absolute inset-0 rounded-[10px] z-20 overflow-hidden",
							style: {
								background: "linear-gradient(168deg, #f7f0e1 0%, #efe3cc 52%, #e5d5b6 100%)",
								boxShadow: "inset 0 1px 0 rgba(255,255,255,0.65)"
							},
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("svg", {
									viewBox: "0 0 100 68",
									preserveAspectRatio: "none",
									className: "absolute inset-0 w-full h-full pointer-events-none opacity-45",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("path", {
										d: "M0 0 L50 38 L100 0",
										fill: "none",
										stroke: "#b79658",
										strokeWidth: "0.35"
									}), /* @__PURE__ */ import_jsx_runtime.jsx("path", {
										d: "M0 68 L36 33 M100 68 L64 33",
										fill: "none",
										stroke: "#b79658",
										strokeWidth: "0.3"
									})]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("div", { className: "absolute inset-[10px] rounded-[6px] border border-[#be974b]/35 pointer-events-none" }),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "absolute bottom-5 right-5 sm:bottom-6 sm:right-6 w-14 h-16 sm:w-16 sm:h-[72px] rounded-[3px] border border-dashed border-[#a67d39]/60 bg-[#fcf6e9]/90 flex flex-col items-center justify-center shadow-sm pointer-events-none rotate-[4deg]",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "text-[8px] tracking-[0.18em] text-[#8d6728]",
											children: "DEC"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "text-lg sm:text-xl leading-none text-[#7b2326] font-semibold my-0.5",
											style: { fontFamily: "var(--font-display)" },
											children: "25"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "text-[8px] tracking-[0.12em] text-[#8d6728]",
											children: "TO ANNIE"
										})
									]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "absolute inset-x-0 bottom-[18%] sm:bottom-[19%] flex flex-col items-center justify-center px-6 pointer-events-none",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx("p", {
											className: "text-[10px] sm:text-[11px] tracking-[0.28em] text-[#9a7332] mb-1.5 uppercase",
											children: "A Christmas Letter"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
											className: "text-[clamp(1.75rem,5.2vw,2.5rem)] leading-tight tracking-[0.12em] text-[#2e2216] font-medium",
											style: { fontFamily: "var(--font-display)" },
											children: "给Annie的一封信"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("div", { className: "mt-2.5 w-16 h-px bg-[#b89249]/55" })
									]
								})
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: `absolute left-0 right-0 top-0 h-[56%] origin-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] pointer-events-none ${isOpening ? "z-10" : "z-30"}`,
							style: {
								transformStyle: "preserve-3d",
								transform: isOpening ? "rotateX(-170deg)" : "rotateX(0deg)"
							},
							children: /* @__PURE__ */ import_jsx_runtime.jsxs("svg", {
								viewBox: "0 0 100 56",
								preserveAspectRatio: "none",
								className: "w-full h-full drop-shadow-[0_6px_12px_rgba(32,20,8,0.16)]",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("defs", { children: /* @__PURE__ */ import_jsx_runtime.jsxs("linearGradient", {
										id: "flapPaperGrad",
										x1: "0%",
										y1: "0%",
										x2: "100%",
										y2: "100%",
										children: [
											/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
												offset: "0%",
												stopColor: "#f8f2e4"
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
												offset: "55%",
												stopColor: "#efe2c9"
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
												offset: "100%",
												stopColor: "#e2d1b1"
											})
										]
									}) }),
									/* @__PURE__ */ import_jsx_runtime.jsx("path", {
										d: "M1,0 L99,0 L50,53.5 Z",
										fill: "url(#flapPaperGrad)",
										stroke: "#bf9b54",
										strokeWidth: "0.45"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("path", {
										d: "M10,2 L90,2 L50,45.5 Z",
										fill: "none",
										stroke: "#be974b",
										strokeOpacity: "0.28",
										strokeWidth: "0.35",
										strokeDasharray: "1.8 1.4"
									})
								]
							})
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							ref: trackRef,
							onPointerMove: handleTrackPointerMove,
							onPointerDown: handleTrackPointerDown,
							onPointerLeave: handleTrackPointerLeave,
							style: { touchAction: "none" },
							className: `absolute left-[-6px] right-[-6px] top-[46%] -translate-y-1/2 h-20 z-40 flex items-center justify-center transition-opacity duration-300 ${isOpening ? "opacity-0 pointer-events-none" : "opacity-100 cursor-ew-resize"}`,
							"aria-label": "划开信封封口",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "relative w-full h-7 flex items-center",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("div", { className: "absolute inset-x-3 h-[2px] border-t-2 border-dashed border-[#a67c35]/55" }),
									/* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "absolute left-3 h-[4px] rounded-full transition-all duration-75",
										style: {
											width: `calc(${(tearProgress * 100).toFixed(1)}% - 18px)`,
											minWidth: tearProgress > .01 ? "6px" : "0px",
											background: "linear-gradient(90deg, rgba(232,207,155,0.2) 0%, #f7e4b2 75%, #fff8df 100%)",
											boxShadow: tearProgress > .01 ? "0 0 14px rgba(244, 212, 134, 0.9), 0 0 4px #fff7dd" : "none"
										}
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "absolute left-0.5 text-[11px] text-[#e8cf9b]/90 font-semibold pointer-events-none drop-shadow",
										children: "▸"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "absolute right-0.5 text-[11px] text-[#e8cf9b]/90 font-semibold pointer-events-none drop-shadow",
										children: "◂"
									}),
									sparks.map((spark) => /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "pointer-events-none absolute top-1/2 rounded-full bg-[#fae6ad]",
										style: {
											left: `${spark.xPct}%`,
											width: `${spark.size}px`,
											height: `${spark.size}px`,
											boxShadow: "0 0 8px rgba(250, 230, 173, 0.95)",
											"--dx": `${spark.dx}px`,
											"--dy": `${spark.dy}px`,
											animation: "letterSparkBurst 620ms ease-out forwards"
										}
									}, spark.id))
								]
							}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: triggerOpen,
								title: "点击或划开蜡封",
								style: {
									transform: `scale(${(1 - tearProgress * .14).toFixed(3)}) rotate(${(tearProgress * 8).toFixed(1)}deg)`,
									opacity: Math.max(.18, 1 - tearProgress * .72),
									background: "radial-gradient(circle at 32% 30%, #a53237 0%, #7d2024 55%, #511216 100%)",
									boxShadow: "0 6px 18px rgba(45, 10, 12, 0.55), inset 0 1px 2px rgba(255, 210, 185, 0.35), 0 0 0 2px rgba(196, 152, 74, 0.45)"
								},
								className: "absolute left-1/2 -translate-x-1/2 w-[58px] h-[58px] sm:w-[64px] sm:h-[64px] rounded-full flex items-center justify-center transition-transform duration-150 cursor-pointer hover:brightness-110 focus:outline-none",
								children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "w-[44px] h-[44px] sm:w-[49px] sm:h-[49px] rounded-full border border-[#e5c17d]/55 flex flex-col items-center justify-center",
									children: /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "text-xl sm:text-2xl leading-none text-[#f3dfb0] font-medium",
										style: { fontFamily: "var(--font-display)" },
										children: "A"
									})
								})
							})]
						})
					]
				})
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("p", {
				className: `mt-8 text-xs sm:text-[13px] tracking-[0.2em] text-[#e8cf9b]/85 transition-opacity duration-300 ${isOpening ? "opacity-0" : "opacity-100"}`,
				children: tearProgress > .08 ? `继续划开封口 · ${Math.min(100, Math.round(tearProgress / .68 * 100))}%` : "鼠标划过封口 · 撕开这份圣诞来信"
			})
		]
	});
}
// src/components/EndingLetterModal.tsx
function EndingLetterModal({ open, content, onChange, onReplaySlideshow, onClose, isOwnerSignedIn, cloudStatus, cloudMessage, onPublishToCloud }) {
	const [editing, setEditing] = import_react.useState(false);
	const textareaRef = import_react.useRef(null);
	import_react.useEffect(() => {
		if (!open) setEditing(false);
	}, [open]);
	import_react.useEffect(() => {
		if (open && editing) textareaRef.current?.focus();
	}, [open, editing]);
	if (!open) return null;
	return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "fixed inset-0 z-40 flex items-center justify-center px-4 py-6 overflow-y-auto",
		style: { backgroundColor: "rgba(1, 15, 11, 0.74)" },
		onClick: onClose,
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			onClick: (e) => e.stopPropagation(),
			className: "relative w-full max-w-[600px] rounded-[12px] shadow-[0_30px_90px_rgba(0,0,0,0.68),0_0_0_1px_rgba(212,175,90,0.36)] overflow-hidden",
			style: { background: "linear-gradient(165deg, #fcf8ee 0%, #f5ecda 55%, #ece0c8 100%)" },
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("div", { className: "pointer-events-none absolute inset-[10px] rounded-[7px] border border-[#b89249]/40" }),
				/* @__PURE__ */ import_jsx_runtime.jsx("div", { className: "pointer-events-none absolute inset-[14px] rounded-[5px] border border-[#b89249]/20" }),
				/* @__PURE__ */ import_jsx_runtime.jsx("button", {
					type: "button",
					onClick: onClose,
					title: "返回圣诞树",
					className: "absolute top-5 right-5 z-10 p-1.5 rounded-full text-[#7a6042] hover:text-[#2e2216] hover:bg-[#b89249]/15 transition-colors",
					children: /* @__PURE__ */ import_jsx_runtime.jsx(X, { className: "w-4 h-4" })
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "relative px-7 sm:px-11 pt-8 pb-7",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex flex-col items-center mb-5",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "w-9 h-9 rounded-full flex items-center justify-center shadow-sm mb-2.5",
								style: {
									background: "radial-gradient(circle at 32% 30%, #a53237 0%, #7d2024 60%, #511216 100%)",
									boxShadow: "0 0 0 2px rgba(196,152,74,0.45)"
								},
								children: /* @__PURE__ */ import_jsx_runtime.jsx(Sparkles, { className: "w-4 h-4 text-[#f5e1b0]" })
							}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "text-[10px] tracking-[0.28em] text-[#9b7638] uppercase",
								children: "A Note For You"
							})]
						}),
						editing ? /* @__PURE__ */ import_jsx_runtime.jsx("input", {
							type: "text",
							value: content.salutation,
							maxLength: 40,
							onChange: (e) => onChange({
								...content,
								salutation: e.target.value
							}),
							placeholder: "例如：亲爱的 Annie：",
							className: "w-full bg-transparent border-b border-[#b89249]/45 pb-1.5 mb-4 text-xl sm:text-[22px] text-[#2d2115] placeholder:text-[#9c8468]/60 outline-none focus:border-[#9e742b]",
							style: { fontFamily: "var(--font-display)" }
						}) : /* @__PURE__ */ import_jsx_runtime.jsx("h2", {
							onClick: () => setEditing(true),
							title: "点击编辑",
							className: "mb-4 text-xl sm:text-[22px] text-[#2d2115] tracking-[0.06em] cursor-text",
							style: { fontFamily: "var(--font-display)" },
							children: content.salutation || "亲爱的 Annie："
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "relative rounded-md px-1",
							style: {
								backgroundImage: "repeating-linear-gradient(to bottom, transparent 0px, transparent 31px, rgba(168, 134, 78, 0.28) 32px)",
								backgroundPosition: "0 6px"
							},
							children: editing ? /* @__PURE__ */ import_jsx_runtime.jsx("textarea", {
								ref: textareaRef,
								value: content.body,
								onChange: (e) => onChange({
									...content,
									body: e.target.value
								}),
								rows: 8,
								maxLength: 1200,
								placeholder: "在这里写下你想说的话...",
								className: "w-full min-h-[256px] bg-transparent text-[15px] sm:text-base leading-[32px] tracking-[0.04em] text-[#3a2b1c] placeholder:text-[#9c8468]/60 outline-none resize-none py-1",
								style: { fontFamily: "var(--font-display)" }
							}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								onClick: () => setEditing(true),
								title: "点击编辑这段话",
								className: "min-h-[256px] whitespace-pre-wrap text-[15px] sm:text-base leading-[32px] tracking-[0.04em] text-[#3a2b1c] py-1 cursor-text",
								style: { fontFamily: "var(--font-display)" },
								children: content.body || "点击这里写下你想说的话..."
							})
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "mt-6 flex flex-col items-end gap-1.5",
							children: editing ? /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx("input", {
								type: "text",
								value: content.signature,
								maxLength: 32,
								onChange: (e) => onChange({
									...content,
									signature: e.target.value
								}),
								placeholder: "署名",
								className: "w-48 text-right bg-transparent border-b border-[#b89249]/40 text-base text-[#2d2115] placeholder:text-[#9c8468]/60 outline-none focus:border-[#9e742b] pb-0.5",
								style: { fontFamily: "var(--font-display)" }
							}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
								type: "text",
								value: content.dateText,
								maxLength: 32,
								onChange: (e) => onChange({
									...content,
									dateText: e.target.value
								}),
								placeholder: "日期",
								className: "w-48 text-right bg-transparent border-b border-[#b89249]/30 text-xs tracking-[0.14em] text-[#7a6042] placeholder:text-[#9c8468]/60 outline-none focus:border-[#9e742b] pb-0.5"
							})] }) : /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								onClick: () => setEditing(true),
								title: "点击编辑署名与日期",
								className: "text-right cursor-text",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-base sm:text-lg text-[#2d2115] tracking-[0.08em]",
									style: { fontFamily: "var(--font-display)" },
									children: content.signature
								}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xs tracking-[0.16em] text-[#836640] mt-0.5",
									children: content.dateText
								})]
							})
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "mt-7 pt-4 border-t border-[#b89249]/25 flex flex-wrap items-center justify-between gap-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "text-[11px] text-[#8b6f47]/85",
								children: cloudMessage ? cloudMessage : editing ? "修改自动保存到本地；点击「发布到云端」可同步给所有打开链接的人" : "点击信纸任意文字即可编辑"
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [
									editing ? /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										onClick: () => setEditing(false),
										className: "flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#7b2326] text-[#faf3e6] text-xs font-medium hover:bg-[#8f2a2e] transition-colors whitespace-nowrap shrink-0",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-3.5 h-3.5" }), "完成编辑"]
									}) : /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										onClick: () => setEditing(true),
										className: "flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2e2216] text-[#f6ebd6] text-xs font-medium hover:bg-[#433221] transition-colors whitespace-nowrap shrink-0",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(Pencil, { className: "w-3.5 h-3.5" }), "编辑信纸"]
									}),
									onPublishToCloud && /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										disabled: cloudStatus === "syncing",
										onClick: onPublishToCloud,
										className: "flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#a87e34] text-[#fffaf0] text-xs font-medium hover:bg-[#966e2a] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(Cloud, { className: "w-3.5 h-3.5" }), cloudStatus === "syncing" ? "同步中..." : isOwnerSignedIn ? "发布到云端" : "登录并发布"]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										onClick: onReplaySlideshow,
										className: "flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#b89249]/45 text-xs text-[#5d472c] hover:bg-[#b89249]/15 transition-colors whitespace-nowrap shrink-0",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(RotateCcw, { className: "w-3.5 h-3.5" }), "重新轮播"]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "button",
										onClick: onClose,
										className: "px-3 py-2 rounded-lg border border-[#b89249]/30 text-xs text-[#6d5438] hover:bg-[#b89249]/12 transition-colors whitespace-nowrap shrink-0",
										children: "返回圣诞树"
									})
								]
							})]
						})
					]
				})
			]
		})
	});
}
// src/App.tsx
var DEFAULT_MUSIC_LABEL = "有我呢 · 郭一凡";
var DEFAULT_MUSIC_FULL = "《有我呢》 · 郭一凡";
var PANORAMA_WAIT_SECONDS = 5;
var SLIDE_INTERVAL_MS = 6e3;
function App() {
	const [photos, setPhotos] = import_react.useState(DEFAULT_PHOTOS);
	const [mode, setMode] = import_react.useState("tree");
	const [showPhotos, setShowPhotos] = import_react.useState(true);
	const [focusedPhotoId, setFocusedPhotoId] = import_react.useState(null);
	const [dockCollapsed, setDockCollapsed] = import_react.useState(false);
	const [managerOpen, setManagerOpen] = import_react.useState(false);
	const [positionOpen, setPositionOpen] = import_react.useState(false);
	const [isEditingCaption, setIsEditingCaption] = import_react.useState(false);
	const [letterOpened, setLetterOpened] = import_react.useState(false);
	const [endingLetterOpen, setEndingLetterOpen] = import_react.useState(false);
	const [endingLetter, setEndingLetter] = import_react.useState(() => loadEndingLetter());
	const [authUser, setAuthUser] = import_react.useState(null);
	const [cloudStatus, setCloudStatus] = import_react.useState("idle");
	const [cloudMessage, setCloudMessage] = import_react.useState("");
	const metaSyncTimerRef = import_react.useRef(null);
	const captionSyncTimersRef = import_react.useRef(/* @__PURE__ */ new Map());
	const isOwnerSignedIn = isVerifiedOwner(authUser);
	const initialLayout = import_react.useMemo(() => loadSavedLayout(), []);
	const [treeOffset, setTreeOffset] = import_react.useState(initialLayout.treeOffset);
	const [titlePlacement, setTitlePlacement] = import_react.useState(initialLayout.titlePlacement);
	const titleDragRef = import_react.useRef({
		dragging: false,
		offsetX: 0,
		offsetY: 0
	});
	const [isDraggingTitle, setIsDraggingTitle] = import_react.useState(false);
	const [panoramaCountdown, setPanoramaCountdown] = import_react.useState(PANORAMA_WAIT_SECONDS);
	const [autoPlayActive, setAutoPlayActive] = import_react.useState(false);
	const [hasClickedPhoto, setHasClickedPhoto] = import_react.useState(false);
	const autoIndexRef = import_react.useRef(0);
	const [pinchToggleTick, setPinchToggleTick] = import_react.useState(0);
	const [resetCameraTick, setResetCameraTick] = import_react.useState(0);
	const audioEngineRef = import_react.useRef(null);
	const customAudioUrlRef = import_react.useRef(null);
	const [isPlayingMusic, setIsPlayingMusic] = import_react.useState(false);
	const [muted, setMuted] = import_react.useState(false);
	const [musicName, setMusicName] = import_react.useState(DEFAULT_MUSIC_FULL);
	const [isCustomMusic, setIsCustomMusic] = import_react.useState(false);
	import_react.useEffect(() => {
		saveLayout(treeOffset, titlePlacement);
	}, [treeOffset, titlePlacement]);
	import_react.useEffect(() => {
		saveEndingLetter(endingLetter);
	}, [endingLetter]);
	import_react.useEffect(() => {
		if (!isDraggingTitle) return;
		const onMove = (e) => {
			if (!titleDragRef.current.dragging) return;
			const nextX = Math.max(8, Math.min(window.innerWidth - 120, e.clientX - titleDragRef.current.offsetX));
			const nextY = Math.max(8, Math.min(window.innerHeight - 100, e.clientY - titleDragRef.current.offsetY));
			setTitlePlacement((prev) => ({
				...prev,
				x: nextX,
				y: nextY
			}));
		};
		const onUp = () => {
			titleDragRef.current.dragging = false;
			setIsDraggingTitle(false);
		};
		window.addEventListener("pointermove", onMove);
		window.addEventListener("pointerup", onUp);
		return () => {
			window.removeEventListener("pointermove", onMove);
			window.removeEventListener("pointerup", onUp);
		};
	}, [isDraggingTitle]);
	import_react.useEffect(() => {
		const unsub = onAuthStateChanged(auth, (user) => {
			setAuthUser(user);
		});
		return () => unsub();
	}, []);
	import_react.useEffect(() => {
		let active = true;
		const loadAll = async () => {
			const localPhotos = await hydrateInitialPhotos();
			if (!active) return;
			setPhotos(localPhotos);
			try {
				const snapshot = await fetchSharedTreeData();
				if (!active) return;
				if (snapshot.hasMeta) {
					if (snapshot.titleText) setTitlePlacement((prev) => ({
						...prev,
						text: snapshot.titleText
					}));
					if (snapshot.endingLetter) setEndingLetter(snapshot.endingLetter);
				}
				if (Object.keys(snapshot.photoOverrides).length > 0) setPhotos((prev) => prev.map((p) => {
					const ov = snapshot.photoOverrides[p.id];
					if (!ov) return p;
					return {
						...p,
						caption: ov.caption || p.caption,
						subtitle: ov.subtitle || p.subtitle,
						customUrl: ov.imageDataUrl ? ov.imageDataUrl : p.customUrl ?? null
					};
				}));
			} catch {}
		};
		loadAll();
		return () => {
			active = false;
		};
	}, []);
	import_react.useEffect(() => {
		const engine = new BackgroundMusicEngine();
		audioEngineRef.current = engine;
		let disposed = false;
		const tryAutoPlay = async () => {
			const ok = await engine.play();
			if (!disposed) setIsPlayingMusic(ok);
			return ok;
		};
		loadCustomAudio().then(async (saved) => {
			if (disposed) return;
			if (saved) {
				const blobUrl = URL.createObjectURL(saved.blob);
				customAudioUrlRef.current = blobUrl;
				engine.setCustomTrack(blobUrl);
				setMusicName(saved.name);
				setIsCustomMusic(true);
			}
			await tryAutoPlay();
		});
		const unlockOnGesture = () => {
			if (!audioEngineRef.current) return;
			audioEngineRef.current.play().then((ok) => {
				if (!disposed && ok) {
					setIsPlayingMusic(true);
					window.removeEventListener("pointerdown", unlockOnGesture);
					window.removeEventListener("keydown", unlockOnGesture);
					window.removeEventListener("touchstart", unlockOnGesture);
				}
			});
		};
		window.addEventListener("pointerdown", unlockOnGesture);
		window.addEventListener("keydown", unlockOnGesture);
		window.addEventListener("touchstart", unlockOnGesture);
		return () => {
			disposed = true;
			window.removeEventListener("pointerdown", unlockOnGesture);
			window.removeEventListener("keydown", unlockOnGesture);
			window.removeEventListener("touchstart", unlockOnGesture);
			engine.dispose();
			if (customAudioUrlRef.current) {
				URL.revokeObjectURL(customAudioUrlRef.current);
				customAudioUrlRef.current = null;
			}
		};
	}, []);
	import_react.useEffect(() => {
		if (!letterOpened || hasClickedPhoto || autoPlayActive || !showPhotos) return;
		if (panoramaCountdown === null) return;
		if (panoramaCountdown <= 0) {
			setPanoramaCountdown(null);
			setAutoPlayActive(true);
			autoIndexRef.current = 0;
			setFocusedPhotoId(photos[0]?.id ?? 1);
			return;
		}
		const timer = window.setTimeout(() => {
			setPanoramaCountdown((prev) => prev === null ? null : prev - 1);
		}, 1e3);
		return () => window.clearTimeout(timer);
	}, [
		letterOpened,
		panoramaCountdown,
		hasClickedPhoto,
		autoPlayActive,
		showPhotos,
		photos
	]);
	import_react.useEffect(() => {
		if (!autoPlayActive || !showPhotos || isEditingCaption || managerOpen || endingLetterOpen) return;
		const timer = window.setInterval(() => {
			const nextIdx = autoIndexRef.current + 1;
			if (nextIdx >= photos.length) {
				setAutoPlayActive(false);
				setFocusedPhotoId(null);
				setEndingLetterOpen(true);
				return;
			}
			autoIndexRef.current = nextIdx;
			setFocusedPhotoId(photos[nextIdx]?.id ?? 1);
		}, SLIDE_INTERVAL_MS);
		return () => window.clearInterval(timer);
	}, [
		autoPlayActive,
		showPhotos,
		isEditingCaption,
		managerOpen,
		endingLetterOpen,
		photos
	]);
	import_react.useEffect(() => {
		if (focusedPhotoId === null) return;
		const idx = photos.findIndex((p) => p.id === focusedPhotoId);
		if (idx >= 0) autoIndexRef.current = idx;
	}, [focusedPhotoId, photos]);
	const handleSelectPhoto = import_react.useCallback((id) => {
		setHasClickedPhoto(true);
		setPanoramaCountdown(null);
		setAutoPlayActive(false);
		setFocusedPhotoId((prev) => prev === id ? null : id);
	}, []);
	const handleClearFocus = import_react.useCallback(() => {
		setFocusedPhotoId(null);
		setAutoPlayActive(false);
		setIsEditingCaption(false);
	}, []);
	const handleToggleAutoPlay = import_react.useCallback(() => {
		if (autoPlayActive) {
			setAutoPlayActive(false);
			return;
		}
		setShowPhotos(true);
		setPanoramaCountdown(null);
		setHasClickedPhoto(true);
		setAutoPlayActive(true);
		const currentIdx = focusedPhotoId !== null ? photos.findIndex((p) => p.id === focusedPhotoId) : -1;
		const startIdx = currentIdx >= 0 ? currentIdx : 0;
		autoIndexRef.current = startIdx;
		setFocusedPhotoId(photos[startIdx]?.id ?? 1);
	}, [
		autoPlayActive,
		focusedPhotoId,
		photos
	]);
	const handleStepPhoto = import_react.useCallback((dir) => {
		if (photos.length === 0) return;
		const nextIdx = ((focusedPhotoId !== null ? photos.findIndex((p) => p.id === focusedPhotoId) : 0) + dir + photos.length) % photos.length;
		autoIndexRef.current = nextIdx;
		setFocusedPhotoId(photos[nextIdx].id);
	}, [focusedPhotoId, photos]);
	const scheduleMetaSync = import_react.useCallback((nextTitle, nextLetter) => {
		if (!isVerifiedOwner(auth.currentUser)) return;
		if (metaSyncTimerRef.current !== null) window.clearTimeout(metaSyncTimerRef.current);
		setCloudStatus("syncing");
		metaSyncTimerRef.current = window.setTimeout(() => {
			publishTreeMeta({
				titleText: nextTitle,
				endingLetter: nextLetter
			}).then(() => {
				setCloudStatus("saved");
				setCloudMessage("已同步到云端");
			}).catch(() => {
				setCloudStatus("error");
				setCloudMessage("云端同步失败，请稍后重试");
			});
		}, 1200);
	}, []);
	import_react.useEffect(() => {
		return () => {
			if (metaSyncTimerRef.current !== null) window.clearTimeout(metaSyncTimerRef.current);
			captionSyncTimersRef.current.forEach((id) => window.clearTimeout(id));
			captionSyncTimersRef.current.clear();
		};
	}, []);
	const handleUpdateCaption = import_react.useCallback((id, caption) => {
		setPhotos((prev) => {
			const next = prev.map((p) => p.id === id ? {
				...p,
				caption
			} : p);
			saveCaptions(next);
			const updated = next.find((p) => p.id === id);
			if (updated && isVerifiedOwner(auth.currentUser)) {
				const oldTimer = captionSyncTimersRef.current.get(id);
				if (oldTimer !== void 0) window.clearTimeout(oldTimer);
				setCloudStatus("syncing");
				const t = window.setTimeout(() => {
					publishTreePhoto(updated).then(() => {
						setCloudStatus("saved");
						setCloudMessage("文字已同步到云端");
					}).catch(() => {
						setCloudStatus("error");
						setCloudMessage("同步失败，请稍后重试");
					});
				}, 1200);
				captionSyncTimersRef.current.set(id, t);
			}
			return next;
		});
	}, []);
	const handleReplaceImage = import_react.useCallback((id, file) => {
		compressImageToDataUrl(file).then((dataUrl) => {
			if (!dataUrl) return;
			setPhotos((prev) => {
				const next = prev.map((p) => p.id === id ? {
					...p,
					customUrl: dataUrl
				} : p);
				const updated = next.find((p) => p.id === id);
				if (updated && isVerifiedOwner(auth.currentUser)) {
					setCloudStatus("syncing");
					publishTreePhoto(updated).then(() => {
						setCloudStatus("saved");
						setCloudMessage("照片已同步到云端");
					}).catch(() => {
						setCloudStatus("error");
						setCloudMessage("照片同步失败，请重试");
					});
				}
				return next;
			});
			saveCustomPhoto(id, dataUrl);
		});
	}, []);
	const handleResetPhoto = import_react.useCallback((id) => {
		setPhotos((prev) => {
			const next = prev.map((p) => p.id === id ? {
				...p,
				customUrl: null
			} : p);
			const updated = next.find((p) => p.id === id);
			if (updated && isVerifiedOwner(auth.currentUser)) {
				setCloudStatus("syncing");
				publishTreePhoto(updated).then(() => {
					setCloudStatus("saved");
					setCloudMessage("已恢复默认并同步");
				}).catch(() => {
					setCloudStatus("error");
					setCloudMessage("同步失败，请重试");
				});
			}
			return next;
		});
		clearCustomPhoto(id);
	}, []);
	const handleResetAll = import_react.useCallback(() => {
		setPhotos(DEFAULT_PHOTOS);
		clearAllCustomMedia();
		if (isVerifiedOwner(auth.currentUser)) {
			setCloudStatus("syncing");
			publishAllToCloud({
				photos: DEFAULT_PHOTOS,
				titleText: titlePlacement.text,
				endingLetter
			}).then(() => {
				setCloudStatus("saved");
				setCloudMessage("已恢复默认并同步");
			}).catch(() => {
				setCloudStatus("error");
				setCloudMessage("同步失败，请重试");
			});
		}
	}, [titlePlacement.text, endingLetter]);
	const handlePublishToCloud = import_react.useCallback(async () => {
		setCloudStatus("syncing");
		setCloudMessage("正在保存并同步到云端...");
		try {
			let user = auth.currentUser;
			if (!isVerifiedOwner(user)) {
				user = await signInOwnerWithGoogle();
				setAuthUser(user);
			}
			if (!isVerifiedOwner(user)) {
				setCloudStatus("error");
				setCloudMessage("仅创建者账号可发布到云端");
				return;
			}
			await publishAllToCloud({
				photos,
				titleText: titlePlacement.text,
				endingLetter
			});
			setCloudStatus("saved");
			setCloudMessage("全部照片、文字与信纸已发布到云端");
		} catch {
			setCloudStatus("error");
			setCloudMessage("登录或保存失败，请重试");
		}
	}, [
		photos,
		titlePlacement.text,
		endingLetter
	]);
	const handleSignOutCloud = import_react.useCallback(async () => {
		await signOutOwner();
		setCloudStatus("idle");
		setCloudMessage("");
	}, []);
	const handleUploadMusic = import_react.useCallback(async (file) => {
		if (customAudioUrlRef.current) URL.revokeObjectURL(customAudioUrlRef.current);
		const blobUrl = URL.createObjectURL(file);
		customAudioUrlRef.current = blobUrl;
		setMusicName(file.name.replace(/\.[^.]+$/, ""));
		setIsCustomMusic(true);
		await saveCustomAudio(file.name.replace(/\.[^.]+$/, ""), file);
		if (audioEngineRef.current) {
			audioEngineRef.current.setCustomTrack(blobUrl);
			const ok = await audioEngineRef.current.play();
			setIsPlayingMusic(ok);
		}
	}, []);
	const handleResetMusic = import_react.useCallback(async () => {
		if (customAudioUrlRef.current) {
			URL.revokeObjectURL(customAudioUrlRef.current);
			customAudioUrlRef.current = null;
		}
		await clearCustomAudio();
		setMusicName(DEFAULT_MUSIC_FULL);
		setIsCustomMusic(false);
		if (audioEngineRef.current) {
			audioEngineRef.current.setCustomTrack(null);
			const ok = await audioEngineRef.current.play();
			setIsPlayingMusic(ok);
		}
	}, []);
	const handleToggleMusic = import_react.useCallback(() => {
		const engine = audioEngineRef.current;
		if (!engine) return;
		if (isPlayingMusic) {
			engine.pause();
			setIsPlayingMusic(false);
		} else engine.play().then((ok) => setIsPlayingMusic(ok));
	}, [isPlayingMusic]);
	const handleToggleMute = import_react.useCallback(() => {
		setMuted((prev) => {
			const next = !prev;
			audioEngineRef.current?.setMuted(next);
			return next;
		});
	}, []);
	const handleBeginLetterOpen = import_react.useCallback(() => {
		if (!audioEngineRef.current) return;
		audioEngineRef.current.play().then((ok) => {
			if (ok) setIsPlayingMusic(true);
		});
	}, []);
	const handleLetterOpened = import_react.useCallback(() => {
		setLetterOpened(true);
		setHasClickedPhoto(false);
		setAutoPlayActive(false);
		setFocusedPhotoId(null);
		setPanoramaCountdown(PANORAMA_WAIT_SECONDS);
	}, []);
	const handleReplayLetter = import_react.useCallback(() => {
		setManagerOpen(false);
		setPositionOpen(false);
		setEndingLetterOpen(false);
		setFocusedPhotoId(null);
		setAutoPlayActive(false);
		setHasClickedPhoto(false);
		setPanoramaCountdown(PANORAMA_WAIT_SECONDS);
		setLetterOpened(false);
	}, []);
	const handleOpenEndingLetter = import_react.useCallback(() => {
		setManagerOpen(false);
		setPositionOpen(false);
		setAutoPlayActive(false);
		setFocusedPhotoId(null);
		setEndingLetterOpen(true);
	}, []);
	const handleReplaySlideshow = import_react.useCallback(() => {
		setEndingLetterOpen(false);
		setPositionOpen(false);
		setShowPhotos(true);
		setHasClickedPhoto(true);
		setPanoramaCountdown(null);
		autoIndexRef.current = 0;
		setFocusedPhotoId(photos[0]?.id ?? 1);
		setAutoPlayActive(true);
	}, [photos]);
	const { handState, videoRef, overlayRef, startCamera, stopCamera, clearError } = useHandGesture({
		onModeGesture: (nextMode) => setMode(nextMode),
		onPinchToggle: () => {
			setHasClickedPhoto(true);
			setPanoramaCountdown(null);
			setAutoPlayActive(false);
			setPinchToggleTick((t) => t + 1);
		}
	});
	const handleToggleCamera = import_react.useCallback(() => {
		if (handState.active) stopCamera();
		else startCamera();
	}, [
		handState.active,
		startCamera,
		stopCamera
	]);
	import_react.useEffect(() => {
		const onKeyDown = (e) => {
			const tag = e.target?.tagName;
			if (tag === "INPUT" || tag === "TEXTAREA") return;
			if (e.key === "h" || e.key === "H") setDockCollapsed((prev) => !prev);
			else if (e.key === "Escape") {
				if (endingLetterOpen) setEndingLetterOpen(false);
				else if (managerOpen) setManagerOpen(false);
				else if (focusedPhotoId !== null) handleClearFocus();
			} else if (e.key === "ArrowRight" && focusedPhotoId !== null) handleStepPhoto(1);
			else if (e.key === "ArrowLeft" && focusedPhotoId !== null) handleStepPhoto(-1);
			else if (e.key === " ") {
				e.preventDefault();
				setMode((prev) => prev === "tree" ? "scattered" : "tree");
			}
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [
		endingLetterOpen,
		managerOpen,
		focusedPhotoId,
		handleClearFocus,
		handleStepPhoto
	]);
	const focusedPhoto = import_react.useMemo(() => focusedPhotoId !== null ? photos.find((p) => p.id === focusedPhotoId) ?? null : null, [focusedPhotoId, photos]);
	const shortTrackLabel = isCustomMusic ? musicName : DEFAULT_MUSIC_LABEL;
	return /* @__PURE__ */ import_jsx_runtime.jsxs("main", {
		className: "relative w-full h-full overflow-hidden bg-[#01130e]",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx(SceneErrorBoundary, { children: /* @__PURE__ */ import_jsx_runtime.jsx(ChristmasTreeScene, {
				mode,
				photos,
				showPhotos,
				focusedPhotoId,
				handState,
				treeOffset,
				onSelectPhoto: handleSelectPhoto,
				onUserInteract: () => {},
				onClearFocus: handleClearFocus,
				pinchToggleTick,
				resetCameraTick
			}) }),
			letterOpened && /* @__PURE__ */ import_jsx_runtime.jsxs("header", {
				style: {
					left: `${titlePlacement.x}px`,
					top: `${titlePlacement.y}px`
				},
				onPointerDown: (e) => {
					e.stopPropagation();
					titleDragRef.current = {
						dragging: true,
						offsetX: e.clientX - titlePlacement.x,
						offsetY: e.clientY - titlePlacement.y
					};
					setIsDraggingTitle(true);
				},
				title: "按住拖动可调整位置，点击底部「位置」可编辑文字与圣诞树坐标",
				className: `fixed z-20 max-w-[68vw] rounded-lg px-2 py-1 -mx-2 -my-1 border transition-colors ${isDraggingTitle ? "cursor-grabbing border-[#e8cf9b]/45 bg-[#031912]/45" : positionOpen ? "cursor-grab border-[#e8cf9b]/40 bg-[#031912]/35" : "cursor-grab border-transparent hover:border-[#e8cf9b]/25 hover:bg-[#031912]/25"}`,
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
					className: "text-[clamp(1.6rem,2.6vw,2.45rem)] leading-tight tracking-[0.06em] text-[#f4ede0] font-normal drop-shadow-md",
					style: { fontFamily: "var(--font-display)" },
					children: titlePlacement.text || "星河圣诞树"
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
					className: "text-xs tracking-[0.12em] text-[#e8cf9b]/72 mt-1",
					children: [mode === "tree" ? "拖拽旋转缩放 · 点击照片放大" : "粒子散落态 · 点击聚合成树", panoramaCountdown !== null && !hasClickedPhoto && showPhotos ? ` · ${panoramaCountdown}s 后自动播放回忆` : ""]
				})]
			}),
			letterOpened && /* @__PURE__ */ import_jsx_runtime.jsx(GesturePreview, {
				handState,
				videoRef,
				overlayRef,
				onClose: stopCamera,
				onDismissError: clearError
			}),
			letterOpened && focusedPhoto && !endingLetterOpen && /* @__PURE__ */ import_jsx_runtime.jsx(FocusedCaptionBar, {
				photo: focusedPhoto,
				total: photos.length,
				isLastPhoto: focusedPhoto.id === photos[photos.length - 1]?.id,
				autoPlaying: autoPlayActive,
				onUpdateCaption: handleUpdateCaption,
				onReplaceImage: handleReplaceImage,
				onPrev: () => handleStepPhoto(-1),
				onNext: () => handleStepPhoto(1),
				onOpenEndingLetter: handleOpenEndingLetter,
				onClose: handleClearFocus,
				onEditFocusChange: setIsEditingCaption
			}),
			letterOpened && !focusedPhoto && /* @__PURE__ */ import_jsx_runtime.jsx(PositionPopover, {
				open: positionOpen,
				onClose: () => setPositionOpen(false),
				treeOffset,
				onChangeTreeOffset: setTreeOffset,
				onResetTreeOffset: () => setTreeOffset(DEFAULT_TREE_OFFSET),
				titlePlacement,
				onChangeTitlePlacement: (next) => {
					setTitlePlacement(next);
					if (next.text !== titlePlacement.text) scheduleMetaSync(next.text, endingLetter);
				},
				onResetTitlePlacement: () => {
					setTitlePlacement(DEFAULT_TITLE_PLACEMENT);
					scheduleMetaSync(DEFAULT_TITLE_PLACEMENT.text, endingLetter);
				}
			}),
			letterOpened && /* @__PURE__ */ import_jsx_runtime.jsx(DockHUD, {
				collapsed: dockCollapsed,
				onToggleCollapse: () => setDockCollapsed((prev) => !prev),
				mode,
				onToggleMode: () => setMode((prev) => prev === "tree" ? "scattered" : "tree"),
				showPhotos,
				onTogglePhotos: () => {
					setShowPhotos((prev) => {
						const next = !prev;
						if (!next) {
							setFocusedPhotoId(null);
							setAutoPlayActive(false);
						}
						return next;
					});
				},
				autoPlayActive,
				panoramaCountdown: hasClickedPhoto || !showPhotos ? null : panoramaCountdown,
				onToggleAutoPlay: handleToggleAutoPlay,
				onOpenManager: () => {
					setPositionOpen(false);
					setManagerOpen(true);
				},
				positionOpen,
				onTogglePosition: () => {
					setFocusedPhotoId(null);
					setAutoPlayActive(false);
					setPositionOpen((prev) => !prev);
				},
				handState,
				onToggleCamera: handleToggleCamera,
				isPlayingMusic,
				muted,
				trackLabel: shortTrackLabel,
				onToggleMusic: handleToggleMusic,
				onToggleMute: handleToggleMute,
				onResetView: () => setResetCameraTick((t) => t + 1)
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(PhotoManagerDrawer, {
				open: managerOpen,
				onClose: () => setManagerOpen(false),
				photos,
				onFocusPhoto: (id) => {
					setShowPhotos(true);
					setHasClickedPhoto(true);
					setPanoramaCountdown(null);
					setAutoPlayActive(false);
					setFocusedPhotoId(id);
				},
				onUpdateCaption: handleUpdateCaption,
				onReplaceImage: handleReplaceImage,
				onResetPhoto: handleResetPhoto,
				onResetAll: handleResetAll,
				musicName,
				isCustomMusic,
				onUploadMusic: (file) => {
					handleUploadMusic(file);
				},
				onResetMusic: () => {
					handleResetMusic();
				},
				onReplayLetter: handleReplayLetter,
				onOpenEndingLetter: handleOpenEndingLetter,
				isOwnerSignedIn,
				ownerEmail: authUser?.email ?? null,
				cloudStatus,
				cloudMessage,
				onPublishToCloud: () => {
					handlePublishToCloud();
				},
				onSignOutCloud: () => {
					handleSignOutCloud();
				}
			}),
			letterOpened && /* @__PURE__ */ import_jsx_runtime.jsx(EndingLetterModal, {
				open: endingLetterOpen,
				content: endingLetter,
				onChange: (next) => {
					setEndingLetter(next);
					scheduleMetaSync(titlePlacement.text, next);
				},
				isOwnerSignedIn,
				cloudStatus,
				cloudMessage,
				onPublishToCloud: () => {
					handlePublishToCloud();
				},
				onReplaySlideshow: handleReplaySlideshow,
				onClose: () => setEndingLetterOpen(false)
			}),
			!letterOpened && /* @__PURE__ */ import_jsx_runtime.jsx(LetterIntroOverlay, {
				onBeginOpen: handleBeginLetterOpen,
				onOpened: handleLetterOpened
			})
		]
	});
}
// src/main.tsx
import_client.createRoot(document.getElementById("root")).render(/* @__PURE__ */ import_jsx_runtime.jsx(App, {}));
