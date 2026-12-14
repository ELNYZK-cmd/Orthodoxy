import { safeAvatar } from '../lib/profiles';

export default function Avatar({ src, name, size = 40 }: { src?: string | null; name?: string | null; size?: number }) {
  const s = safeAvatar(src);
  const style = { width: size, height: size, fontSize: size * 0.42 };
  return s
    ? <img className="avatar" src={s} alt="" style={style} width={size} height={size} />
    : <span className="avatar avatar-ph" style={style} aria-hidden="true">{(name || '✠').trim().charAt(0).toUpperCase()}</span>;
}
