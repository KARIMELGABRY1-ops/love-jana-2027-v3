export interface VinylTrack {
  id: string;
  title: string;
  artist: string;
  src: string;
  cover: string;
  labelColor: string;
  year: string;
  isDefault?: boolean;
  note?: string;
}

interface StoredTrackRecord {
  id: string;
  title: string;
  artist: string;
  cover: string;
  labelColor: string;
  year: string;
  note?: string;
  blob: Blob;
  createdAt: number;
}

const DB_NAME = 'kimi_jenny_vinyl_db';
const STORE_NAME = 'tracks';
const DB_VERSION = 1;

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function saveUploadedTrack(
  file: File,
  meta: { title: string; artist: string; cover: string; labelColor: string; note?: string }
): Promise<VinylTrack> {
  const db = await openDB();
  const id = `custom-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  const record: StoredTrackRecord = {
    id,
    title: meta.title.trim() || file.name.replace(/\.[^/.]+$/, ''),
    artist: meta.artist.trim() || 'من اختيار كيمي',
    cover: meta.cover,
    labelColor: meta.labelColor,
    year: '2027',
    note: meta.note,
    blob: file,
    createdAt: Date.now(),
  };

  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(record);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });

  db.close();
  return {
    id: record.id,
    title: record.title,
    artist: record.artist,
    cover: record.cover,
    labelColor: record.labelColor,
    year: record.year,
    note: record.note,
    src: URL.createObjectURL(record.blob),
  };
}

export async function loadUploadedTracks(): Promise<VinylTrack[]> {
  try {
    const db = await openDB();
    const records = await new Promise<StoredTrackRecord[]>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).getAll();
      req.onsuccess = () => resolve(req.result as StoredTrackRecord[]);
      req.onerror = () => reject(req.error);
    });
    db.close();
    return records
      .sort((a, b) => a.createdAt - b.createdAt)
      .map((r) => ({
        id: r.id,
        title: r.title,
        artist: r.artist,
        cover: r.cover,
        labelColor: r.labelColor,
        year: r.year,
        note: r.note,
        src: URL.createObjectURL(r.blob),
      }));
  } catch {
    return [];
  }
}

export async function deleteUploadedTrack(id: string): Promise<void> {
  try {
    const db = await openDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    db.close();
  } catch {
    // ignore storage errors
  }
}

/**
 * Subtle real-time vintage vinyl crackle & warmth generator using Web Audio API.
 */
export class VinylCrackleEngine {
  private ctx: AudioContext | null = null;
  private noiseNode: AudioBufferSourceNode | null = null;
  private gainNode: GainNode | null = null;
  private active = false;

  start(): void {
    if (this.active) return;
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      if (!this.ctx) {
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }

      const bufferSize = this.ctx.sampleRate * 3;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);

      for (let i = 0; i < bufferSize; i++) {
        // Ultra soft dust hiss + rare warm pop
        const hiss = (Math.random() * 2 - 1) * 0.008;
        const pop = Math.random() > 0.9994 ? (Math.random() * 2 - 1) * 0.14 : 0;
        data[i] = hiss + pop;
      }

      const src = this.ctx.createBufferSource();
      src.buffer = buffer;
      src.loop = true;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 1800;
      filter.Q.value = 0.7;

      const gain = this.ctx.createGain();
      gain.gain.value = 0.22;

      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);
      src.start();

      this.noiseNode = src;
      this.gainNode = gain;
      this.active = true;
    } catch {
      // silently ignore if audio context blocked
    }
  }

  stop(): void {
    if (!this.active) return;
    try {
      this.noiseNode?.stop();
      this.noiseNode?.disconnect();
      this.gainNode?.disconnect();
    } catch {
      // ignore
    }
    this.noiseNode = null;
    this.gainNode = null;
    this.active = false;
  }
}
