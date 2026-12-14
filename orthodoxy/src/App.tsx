import { Route, Routes } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import { MODULES } from './lib/modules';
import { BibleHome, BibleReader } from './pages/Bible';
import { CalendarPage } from './pages/Calendar';
import { DailyPage } from './pages/Daily';
import { QuotesPage } from './pages/Quotes';
import { ArticlePage, ArticlesIndex } from './pages/Articles';
import Home from './pages/Home';
import ModulePage from './pages/ModulePage';
import { ProfilePage } from './pages/Profile';
import { AccountPage, AdminPage, NotFound, SearchPage } from './pages/Misc';

const SPECIAL = new Set(['bible', 'calendar', 'readings']);

/** العربية بلا بادئة (/bible)، والإنجليزية ببادئة (/en/bible). */
function pages() {
  return (
    <>
      <Route index element={<Home />} />
      <Route path="bible" element={<BibleHome />} />
      <Route path="bible/:book" element={<BibleReader />} />
      <Route path="bible/:book/:chapter" element={<BibleReader />} />
      <Route path="calendar" element={<CalendarPage />} />
      <Route path="readings/today" element={<DailyPage />} />
      <Route path="quotes" element={<QuotesPage />} />
      <Route path="articles" element={<ArticlesIndex />} />
      <Route path="articles/:slug" element={<ArticlePage />} />
      {MODULES.filter((m) => !SPECIAL.has(m.id)).map((m) => (
        <Route key={m.id} path={m.path.slice(1)} element={<ModulePage module={m} />} />
      ))}
      <Route path="search" element={<SearchPage />} />
      <Route path="u/:id" element={<ProfilePage />} />
      <Route path="account" element={<AccountPage />} />
      <Route path="admin" element={<AdminPage />} />
      <Route path="*" element={<NotFound />} />
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        {pages()}
      </Route>
      <Route path="/en" element={<MainLayout />}>
        {pages()}
      </Route>
    </Routes>
  );
}
