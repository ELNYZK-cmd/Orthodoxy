import { FormEvent, useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../hooks/useLang';
import { publicName, useAuth } from '../lib/auth';
import { supabase } from '../lib/supabase';

interface Row { id: string | number; display_name: string | null; content: string; created_at: string }

/** تعليقات المقال على جدول comments الحالي (article_slug / display_name / content). */
export default function Comments({ slug }: { slug: string }) {
  const { lang, t, to } = useLang();
  const { session, configured } = useAuth();
  const [rows, setRows] = useState<Row[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    if (!supabase) return;
    const { data, error } = await supabase
      .from('comments')
      .select('id, display_name, content, created_at')
      .eq('article_slug', slug)
      .order('created_at', { ascending: true });
    if (error) setFailed(true);
    else { setFailed(false); setRows((data ?? []) as Row[]); }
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
      display_name: publicName(session.user.email),
      content,
    });
    setBusy(false);
    if (error) { setFailed(true); return; }
    setText('');
    void load();
  };

  return (
    <section className="comments" aria-label={t.commentsTitle}>
      <h2>{t.commentsTitle}</h2>
      {!configured && <p className="dim">{t.commentsNotConfigured}</p>}
      {configured && failed && <p className="dim">{t.commentsError}</p>}
      {configured && !failed && rows === null && <p className="dim">…</p>}
      {rows && rows.length === 0 && <p className="dim">{t.commentsEmpty}</p>}
      {rows?.map((c) => (
        <div className="comment" key={c.id}>
          <div className="meta">{publicName(c.display_name) || t.guest} · {new Date(c.created_at).toLocaleDateString(lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB')}</div>
          <div className="body">{c.content}</div>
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
