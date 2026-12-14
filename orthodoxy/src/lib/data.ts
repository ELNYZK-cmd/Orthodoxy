import { gunzipSync, strFromU8 } from 'fflate';
import type { BibleBook, BookText } from './bible';
import type { PatristicData } from './patristic';

/** بيانات مضمّنة داخل index.html المستقل (gzip + base64). في النسخة العادية تكون null وتُجلب الملفات من الشبكة. */
export interface Embedded {
  books: BibleBook[];
  ar: Record<string, BookText>;
  en: Record<string, BookText>;
  patristic: PatristicData;
}

let cached: Promise<Embedded | null> | null = null;

export function loadEmbedded(): Promise<Embedded | null> {
  cached ??= (async () => {
    const el = typeof document !== 'undefined' ? document.getElementById('orthodoxy-data') : null;
    if (!el?.textContent) return null;
    const bin = atob(el.textContent.trim());
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
    // متصفحات قديمة (آيفون قبل iOS 16.4) بلا DecompressionStream: نفكّ الضغط بمكتبة صغيرة
    if (typeof DecompressionStream === 'undefined' || typeof Blob === 'undefined' || !('stream' in Blob.prototype)) {
      return JSON.parse(strFromU8(gunzipSync(bytes))) as Embedded;
    }
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
    return JSON.parse(await new Response(stream).text()) as Embedded;
  })();
  return cached;
}
