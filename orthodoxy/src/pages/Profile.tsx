import { ChangeEvent, FormEvent, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Avatar from '../components/Avatar';
import { useAsync } from '../hooks/useAsync';
import { useLang } from '../hooks/useLang';
import { publicName, useAuth } from '../lib/auth';
import { BIO_MAX, NAME_MAX, getProfile, resizeAvatar, saveProfile, type Profile } from '../lib/profiles';

/** نموذج تعديل الملف الشخصي (يظهر في صفحة الحساب). */
export function ProfileEditor() {
  const { t, to } = useLang();
  const { session, refreshProfile } = useAuth();
  const uid = session?.user.id ?? '';
  const [name, setName] = useState('');
  const [bio, setBio] = useState('');
  const [avatar, setAvatar] = useState<string | null>(null);
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let live = true;
    void getProfile(uid).then((p) => {
      if (!live) return;
      setName(p?.display_name ?? ''); setBio(p?.bio ?? ''); setAvatar(p?.avatar_url ?? null); setReady(true);
    });
    return () => { live = false; };
  }, [uid]);

  const pick = async (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    e.target.value = '';
    if (!f) return;
    try { setAvatar(await resizeAvatar(f)); setMsg(''); } catch { setMsg(t.profileBadImage); }
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true); setMsg(t.authBusy);
    const err = await saveProfile(uid, { display_name: name, bio, avatar_url: avatar });
    setBusy(false);
    if (err) { setMsg(`${t.profileSaveFail} (${err})`); return; }
    setMsg(t.profileSaved);
    await refreshProfile();
  };

  return (
    <form className="authform profile-form" onSubmit={submit}>
      <h2>{t.profileTitle}</h2>
      <div className="profile-avatar-row">
        <Avatar src={avatar} name={name || publicName(session?.user.email)} size={96} />
        <div>
          <label className="btn" htmlFor="avatar-file">{t.profilePickPhoto}</label>
          <input id="avatar-file" type="file" accept="image/*" onChange={pick} hidden />
          {avatar && <button className="btn" type="button" onClick={() => setAvatar(null)}>{t.profileRemovePhoto}</button>}
        </div>
      </div>
      <label>{t.profileName}
        <input className="input" value={name} maxLength={NAME_MAX} onChange={(e) => setName(e.target.value)} placeholder={publicName(session?.user.email)} />
      </label>
      <label>{t.profileBio}
        <textarea className="input" rows={5} value={bio} maxLength={BIO_MAX} onChange={(e) => setBio(e.target.value)} placeholder={t.profileBioPh} />
      </label>
      <p className="dim">{bio.length}/{BIO_MAX} · {t.profilePublicNote}</p>
      {msg && <p className="dim" role="status">{msg}</p>}
      <div>
        <button className="btn btn-primary" type="submit" disabled={busy || !ready}>{t.profileSave}</button>
        {uid && <Link className="btn" to={to(`/u/${uid}`)}>{t.profileView}</Link>}
      </div>
    </form>
  );
}

/** صفحة الملف العام /u/:id */
export function ProfilePage() {
  const { id = '' } = useParams();
  const { t, to } = useLang();
  const { configured } = useAuth();
  const p = useAsync<Profile | null>(() => getProfile(id), [id]);
  return (
    <div className="container">
      <div className="page-head"><h1>{t.profilePageTitle}</h1></div>
      {!configured && <p className="empty">{t.authNotConfigured}</p>}
      {configured && p.loading && <p className="dim">…</p>}
      {configured && !p.loading && !p.data && <p className="empty">{t.profileNone}</p>}
      {p.data && (
        <section className="section profile-card">
          <Avatar src={p.data.avatar_url} name={p.data.display_name} size={120} />
          <h2>{p.data.display_name || t.guest}</h2>
          {p.data.bio ? <p className="profile-bio">{p.data.bio}</p> : <p className="dim">{t.profileNoBio}</p>}
        </section>
      )}
      <p><Link to={to('/account')}>{t.account}</Link></p>
    </div>
  );
}
