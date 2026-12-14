import { FormEvent, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../lib/auth';
import Avatar from './Avatar';
import { useLang } from '../hooks/useLang';
import { LANGS, stripLang, localePath } from '../i18n';
import { MODULES } from '../lib/modules';
import { useLocation } from 'react-router-dom';

interface Props {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export default function Header({ theme, onToggleTheme }: Props) {
  const { lang, t, to } = useLang();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [q, setQ] = useState('');
  const { session, profile, shownName } = useAuth();

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const query = q.trim();
    if (query) navigate(`${to('/search')}?q=${encodeURIComponent(query)}`);
  };

  const other = LANGS.find((l) => l.code !== lang)!;
  const switchTo = localePath(other.code, stripLang(pathname));

  return (
    <header className="header">
      <div className="container">
        <div className="header-row">
          <Link to={to('/')} className="logo" aria-label={t.siteName}>
            ✠ {t.siteName}
          </Link>
          <form className="search" role="search" onSubmit={submit}>
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={t.search}
              aria-label={t.search}
            />
          </form>
          <Link className="btn" to={switchTo} hrefLang={other.code} lang={other.code}>
            {other.label}
          </Link>
          <button className="btn" type="button" onClick={onToggleTheme} aria-label={t.theme}>
            {theme === 'dark' ? t.light : t.dark}
          </button>
          <Link className="btn btn-primary" to={to('/account')}>
            {session ? <><Avatar src={profile?.avatar_url} name={shownName} size={22} /> {shownName}</> : t.signIn}
          </Link>
        </div>
        <nav className="nav" aria-label={t.menu}>
          {MODULES.map((m) => (
            <NavLink key={m.id} to={to(m.path)}>
              {lang === 'ar' ? m.ar : m.en}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
