import { FormEvent, useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../hooks/useLang';
import { publicName, useAuth } from '../lib/auth';
import Avatar from './Avatar';
import { getProfiles, type Profile } from '../lib/profiles';
import { supabase } from '../lib/supabase';

interface Row { id: string | number; user_id: string | null; display_name: string | null; content: string; created_at: string }

/** تعليقات المقال على جدول comments الحالي (article_slug / display_name / content). */
export default function Comments({ slug }: { slug: string }) {
  const { lang, t, to } = useLang();
  const { session, configured, shownName } = useAuth();
  const [profiles, setProfiles] = useState<Record<string, Profile>>({});
  const [rows, setRows] = useState<Row[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    if (!supabase) return;
    const { data, error } = await supabase
      .from('comments')
      .select('id, user_id, display_name, content, created_at')
      .eq('article_slug', slug)
      .order('created_at', { ascending: true });
    if (error) setFailed(true);
    else {
      const list = (data ?? []) as Row[];
      setFailed(false); setRows(list);
      const ids = [...new Set(list.map((r) => r.user_id).filter((x): x is string => !!x))];
      setProfiles(await getProfiles(ids).catch(() => ({})));
    }
  }, [slug]);

  useEffect(() => { setRows(null); void load(); }, [load]);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const content = text.trim();
    if (!content || !session || !supabase) return;
    setBusy(true);
    const { error } = await supabase.from('comments').insert({
      article_slug: slug,
      user_id: session.user.id,
      display_name: shownName,
      content,
    });
    setBusy(false);
    if (error) { setFailed(true); return; }
    setText('');
    void load();
  };

  const name = (c: Row) => (c.user_id && profiles[c.user_id]?.display_name) || publicName(c.display_name);

  return (
    <section className="comments" aria-label={t.commentsTitle}>
      <h2>{t.commentsTitle}</h2>
      {!configured && <p className="dim">{t.commentsNotConfigured}</p>}
      {configured && failed && <p className="dim">{t.commentsError}</p>}
      {configured && !failed && rows === null && <p className="dim">…</p>}
      {rows && rows.length === 0 && <p className="dim">{t.commentsEmpty}</p>}
      {rows?.map((c) => (
        <div className="comment" key={c.id}>
          <Avatar src={c.user_id ? profiles[c.user_id]?.avatar_url : null} name={name(c)} size={36} />
          <div className="comment-main">
            <div className="meta">
              {c.user_id ? <Link to={to(`/u/${c.user_id}`)}>{name(c) || t.guest}</Link> : (name(c) || t.guest)} · {new Date(c.created_at).toLocaleDateString(lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB')}
            </div>
            <div className="body">{c.content}</div>
          </div>
        </div>
      ))}
      {configured && (session ? (
        <form onSubmit={submit} className="comment-form">
          <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder={t.commentPh} rows={3} maxLength={2000} aria-label={t.commentPh} />
          <button className="btn btn-primary" type="submit" disabled={busy || !text.trim()}>{t.send}</button>
        </form>
      ) : (
        <p>{t.commentLogin} <Link to={to('/account')}>{t.signIn}</Link></p>
      ))}
    </section>
  );
}
