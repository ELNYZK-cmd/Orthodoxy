import { FormEvent, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ARTICLES } from '../data/articles';
import { FATHER_QUOTES } from '../data/quotes';
import PatristicCard from '../components/PatristicCard';
import { loadPatristic, matches } from '../lib/patristic';
import { useAsync } from '../hooks/useAsync';
import { useLang } from '../hooks/useLang';
import { useAuth } from '../lib/auth';
import { ProfileEditor } from './Profile';
import { bookName, normalize, searchBible } from '../lib/bible';

export function SearchPage() {
  const { lang, t, to } = useLang();
  const [params] = useSearchParams();
  const q = params.get('q') ?? '';
  const nq = normalize(q.trim());
  const bible = useAsync(() => (nq.length >= 2 ? searchBible(lang, q, 40) : Promise.resolve(null)), [q, lang]);
  const arts = nq.length < 2 ? [] : ARTICLES.filter((a) =>
    normalize(JSON.stringify([a.titleAr, a.titleEn, a.summaryAr, a.body]) + (a.html ?? '').replace(/<[^>]+>/g, ' ')).includes(nq));
  const pat = useAsync(loadPatristic, []);
  const patHits = nq.length < 2 || !pat.data ? [] : pat.data.items.filter((i) => matches(i, q)).slice(0, 20);
  const fathers = nq.length < 2 ? [] : FATHER_QUOTES.filter((f) => normalize(f.en + ' ' + f.ar).includes(nq));
  return (
    <div className="container">
      <div className="page-head">
        <h1>{t.searchAll}</h1>
        {q && <p>«{q}»</p>}
      </div>
      <section className="section">
        <h2>{t.inBible}</h2>
        {bible.data?.hits.length ? (
          <>
            <p className="dim">{t.resultsCount.replace('{n}', String(bible.data.total))}</p>
            {bible.data.hits.map((h) => (
              <p className="hit" key={`${h.book.slug}${h.chapter}${h.verse}`} lang={lang}>
                <Link to={to(`/bible/${h.book.slug}/${h.chapter}#v${h.verse}`)}>{bookName(h.book, lang)} {h.chapter}:{h.verse}</Link> {h.text}
              </p>
            ))}
          </>
        ) : <p className="dim">{bible.loading && nq.length >= 2 ? '…' : t.none}</p>}
      </section>
      <section className="section">
        <h2>{t.inArticles}</h2>
        {arts.length ? <ul>{arts.map((a) => <li key={a.slug}><Link to={to(`/articles/${a.slug}`)}>{lang === 'ar' ? a.titleAr : a.titleEn}</Link></li>)}</ul> : <p className="dim">{t.none}</p>}
      </section>
      <section className="section">
        <h2>{t.inFathers}</h2>
        {patHits.map((i) => pat.data && <PatristicCard key={i.id} item={i} authors={pat.data.authors} />)}
        {fathers.length ? fathers.map((f) => <p className="hit" key={f.id} lang="en" dir="ltr">{f.en} — {f.workEn}, {f.locEn}</p>) : <p className="dim">{t.none}</p>}
      </section>
    </div>
  );
}

export function AccountPage() {
  const { t } = useLang();
  const { session, configured, signIn, signUp, signOut, shownName } = useAuth();
  const [mode, setMode] = useState<'in' | 'up'>('in');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password) { setMsg(t.authFill); return; }
    setBusy(true); setMsg(t.authBusy);
    const r = mode === 'in' ? await signIn(email.trim(), password) : await signUp(email.trim(), password);
    setBusy(false);
    setMsg(r === null ? '' : r === 'confirm_email' ? t.authConfirm : r === 'not_configured' ? t.authNotConfigured : r);
  };

  return (
    <div className="container">
      <div className="page-head"><h1>{t.account}</h1></div>
      {!configured && <p className="empty">{t.authNotConfigured}</p>}
      {configured && session && (
        <section className="section">
          <p>{t.signedInAs}: <strong>{shownName}</strong></p>
          <ProfileEditor />
          <button className="btn" type="button" onClick={() => void signOut()}>{t.signOut}</button>
        </section>
      )}
      {configured && !session && (
        <form className="authform" onSubmit={submit}>
          <h2>{mode === 'in' ? t.signIn : t.signUp}</h2>
          <input className="input" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t.email} aria-label={t.email} />
          <input className="input" type="password" autoComplete={mode === 'in' ? 'current-password' : 'new-password'} value={password} onChange={(e) => setPassword(e.target.value)} placeholder={t.password} aria-label={t.password} />
          {msg && <p className="dim" role="status">{msg}</p>}
          <button className="btn btn-primary" type="submit" disabled={busy}>{mode === 'in' ? t.signIn : t.signUp}</button>
          <button className="btn" type="button" onClick={() => { setMode(mode === 'in' ? 'up' : 'in'); setMsg(''); }}>
            {mode === 'in' ? t.noAccount : t.haveAccount}
          </button>
        </form>
      )}
    </div>
  );
}

export function AdminPage() {
  const { lang } = useLang();
  const ar = lang === 'ar';
  const items = ar
    ? ['المقالات والكتب', 'الآباء والقديسون', 'الاقتباسات', 'القراءات اليومية', 'اللغات والترجمات', 'المصادر والمراجع', 'مراجعة المحتوى قبل النشر', 'المستخدمون والصلاحيات', 'البلاغات والتعليقات', 'نشاط الموقع']
    : ['Articles and books', 'Fathers and saints', 'Quotations', 'Daily readings', 'Languages and translations', 'Sources and references', 'Pre-publication review', 'Users and roles', 'Reports and comments', 'Site activity'];
  return (
    <div className="container">
      <div className="page-head">
        <h1>ORTHODOXY CONTROL CENTER</h1>
        <p>
          {ar
            ? 'لوحة الإدارة ستتطلب تسجيل الدخول وصلاحية محرر أو مشرف، وتُفرض الصلاحيات في قاعدة البيانات (RLS) لا في الواجهة فقط.'
            : 'The admin panel will require sign-in and an editor or admin role, enforced by database RLS rather than the UI alone.'}
        </p>
      </div>
      <div className="grid">
        {items.map((i) => (
          <div className="card" key={i}>
            <h3>{i}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}

export function NotFound() {
  const { t, to } = useLang();
  return (
    <div className="container">
      <div className="page-head">
        <h1>{t.notFound}</h1>
        <Link to={to('/')}>{t.backHome}</Link>
      </div>
    </div>
  );
}
