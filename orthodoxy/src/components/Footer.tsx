import { Link } from 'react-router-dom';
import { useLang } from '../hooks/useLang';
import { MODULES } from '../lib/modules';
import { FIRST_YEAR, OWNER } from '../lib/site';
import { isSupabaseConfigured } from '../lib/supabase';

export default function Footer() {
  const { lang, t, to } = useLang();
  return (
    <footer className="footer">
      <div className="container">
        <h3>{t.footerSources}</h3>
        <div className="footer-grid">
          {MODULES.map((m) => (
            <Link key={m.id} to={to(m.path)}>
              {lang === 'ar' ? m.ar : m.en}
            </Link>
          ))}
        </div>
        <p>{t.footerNote}</p>
        <p>
          {t.dbStatus}: {isSupabaseConfigured ? t.dbConnected : t.dbNotConfigured}
        </p>
        <p className="copyright">
          © {FIRST_YEAR} <strong>{OWNER}</strong> — {t.copyrightLine}
        </p>
        <p className="note">{t.thirdParty}</p>
      </div>
    </footer>
  );
}
