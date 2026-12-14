import { supabase } from './supabase';

export interface Profile { id: string; display_name: string | null; bio: string | null; avatar_url: string | null }

export const NAME_MAX = 40;
export const BIO_MAX = 500;
const AVATAR_RE = /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/;

/** لا تُعرض إلا صور JPEG مصغّرة ننتجها نحن. */
export const safeAvatar = (v: string | null | undefined): string | null => (v && AVATAR_RE.test(v) ? v : null);

export async function getProfile(id: string): Promise<Profile | null> {
  if (!supabase) return null;
  const { data } = await supabase.from('profiles').select('id, display_name, bio, avatar_url').eq('id', id).maybeSingle();
  return (data as Profile | null) ?? null;
}

export async function getProfiles(ids: string[]): Promise<Record<string, Profile>> {
  const out: Record<string, Profile> = {};
  if (!supabase || !ids.length) return out;
  const { data } = await supabase.from('profiles').select('id, display_name, bio, avatar_url').in('id', ids);
  for (const p of (data ?? []) as Profile[]) out[p.id] = p;
  return out;
}

export async function saveProfile(id: string, v: { display_name: string; bio: string; avatar_url: string | null }): Promise<string | null> {
  if (!supabase) return 'not_configured';
  const { error } = await supabase.from('profiles').upsert({
    id,
    display_name: v.display_name.trim().slice(0, NAME_MAX) || null,
    bio: v.bio.trim().slice(0, BIO_MAX) || null,
    avatar_url: v.avatar_url,
    updated_at: new Date().toISOString(),
  });
  return error ? error.message : null;
}

/** يصغّر الصورة إلى مربع 256px بصيغة JPEG ويعيدها data URL (بضع عشرات الكيلوبايت). */
export async function resizeAvatar(file: File): Promise<string> {
  if (!file.type.startsWith('image/')) throw new Error('not_image');
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((ok, no) => {
      const i = new Image();
      i.onload = () => ok(i);
      i.onerror = () => no(new Error('bad_image'));
      i.src = url;
    });
    const S = 256;
    const c = document.createElement('canvas');
    c.width = S; c.height = S;
    const ctx = c.getContext('2d');
    if (!ctx) throw new Error('no_canvas');
    const side = Math.min(img.width, img.height);
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, S, S);
    ctx.drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, S, S);
    return c.toDataURL('image/jpeg', 0.82);
  } finally {
    URL.revokeObjectURL(url);
  }
}
