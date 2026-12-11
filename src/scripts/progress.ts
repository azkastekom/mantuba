// Progres baca disimpan hanya di perangkat (localStorage). Tidak ada data yang dikirim ke server.
const KEY_DIBACA = 'mantuba:dibaca';
const KEY_TERAKHIR = 'mantuba:terakhir';

export interface Terakhir { id: string; judul: string; penulis: string; jenjang: string; url: string; waktu: number }

function baca<T>(key: string, awal: T): T {
  try {
    const v = localStorage.getItem(key);
    return v ? (JSON.parse(v) as T) : awal;
  } catch {
    return awal;
  }
}
function tulis(key: string, v: unknown) {
  try { localStorage.setItem(key, JSON.stringify(v)); } catch { /* mode privat / penuh */ }
}

export function daftarDibaca(): Set<string> {
  const v = baca<unknown>(KEY_DIBACA, []);
  return new Set(Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : []);
}
export function sudahDibaca(id: string) { return daftarDibaca().has(id); }
export function setDibaca(id: string, nilai: boolean) {
  const s = daftarDibaca();
  if (nilai) s.add(id); else s.delete(id);
  tulis(KEY_DIBACA, [...s]);
}
export function terakhir(): Terakhir | null { return baca<Terakhir | null>(KEY_TERAKHIR, null); }
export function setTerakhir(t: Terakhir) { tulis(KEY_TERAKHIR, t); }

/** Tandai semua elemen [data-book] yang sudah dibaca, dan isi bar progres [data-progress]. */
export function tandaiDibaca(root: ParentNode = document) {
  const s = daftarDibaca();
  root.querySelectorAll<HTMLElement>('[data-book]').forEach((el) => {
    el.dataset.read = String(s.has(el.dataset.book!));
  });
  root.querySelectorAll<HTMLElement>('[data-progress]').forEach((el) => {
    const ids = (el.dataset.progress || '').split(',').filter(Boolean);
    const n = ids.filter((id) => s.has(id)).length;
    const bar = el.querySelector<HTMLElement>('i');
    if (bar) bar.style.width = ids.length ? `${(n / ids.length) * 100}%` : '0';
    const label = el.parentElement?.querySelector<HTMLElement>('[data-progress-label]');
    if (label) label.textContent = `${n}/${ids.length} dibaca`;
    el.setAttribute('aria-valuenow', String(n));
    el.setAttribute('aria-valuemax', String(ids.length));
  });
}
