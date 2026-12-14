import { Outlet } from 'react-router-dom';
import Footer from '../components/Footer';
import Header from '../components/Header';
import { useDocumentLang, useLang } from '../hooks/useLang';
import { useTheme } from '../hooks/useTheme';

export default function MainLayout() {
  const { lang, t } = useLang();
  const { theme, toggle } = useTheme();
  useDocumentLang(lang);

  return (
    <>
      <a className="skip" href="#main">
        {t.skip}
      </a>
      <Header theme={theme} onToggleTheme={toggle} />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
