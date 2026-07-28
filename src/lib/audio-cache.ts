// IndexedDB cache for TTS audio blobs.
// Stores generated audio keyed by a hash of (text + voice + language).

const DB_NAME = "rixora-tts-cache";
const DB_VERSION = 1;
const STORE_NAME = "audio";
const MAX_ENTRIES = 500;

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: "key" });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function hashKey(text: string, voice: string, lang: string): Promise<string> {
  const data = new TextEncoder().encode(`${voice}|${lang}|${text}`);
  const buf = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

interface CacheEntry {
  key: string;
  blob: Blob;
  createdAt: number;
}

export async function getCachedAudio(
  text: string,
  voice: string,
  lang: string
): Promise<Blob | null> {
  try {
    const key = await hashKey(text, voice, lang);
    const db = await openDB();
    return new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, "readonly");
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(key);
      req.onsuccess = () => {
        const entry: CacheEntry | undefined = req.result;
        resolve(entry?.blob ?? null);
      };
      req.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

export async function setCachedAudio(
  text: string,
  voice: string,
  lang: string,
  blob: Blob
): Promise<void> {
  try {
    const key = await hashKey(text, voice, lang);
    const db = await openDB();
    const entry: CacheEntry = { key, blob, createdAt: Date.now() };

    const tx = db.transaction(STORE_NAME, "readwrite");
    const store = tx.objectStore(STORE_NAME);
    store.put(entry);

    // Evict oldest entries if over limit
    const countReq = store.count();
    countReq.onsuccess = () => {
      if (countReq.result > MAX_ENTRIES) {
        const cursor = store.openCursor();
        let toDelete = countReq.result - MAX_ENTRIES;
        cursor.onsuccess = () => {
          if (cursor.result && toDelete > 0) {
            cursor.result.delete();
            toDelete--;
            cursor.result.continue();
          }
        };
      }
    };
  } catch {
    // Silently ignore cache write failures
  }
}
