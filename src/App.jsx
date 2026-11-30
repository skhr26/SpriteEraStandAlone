import { useEffect, useState } from 'react';
import { Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom';

import Header from './components/Header';
import BreakingTicker from './components/BreakingTicker';
import Footer from './components/Footer';
import NotificationBell from './components/NotificationBell';
import HomePage from './pages/HomePage';
import AurPadhoPage from './pages/AurPadhoPage';
import AurpadhoWebStoriesPage from './pages/AurpadhoWebStoriesPage';
import WebStoryViewerPage from './pages/WebStoryViewerPage';
import CricketArticlePage from './pages/CricketArticlePage';
import { pathToCategory } from './data/routeMap';
import Videodetail from './pages/VideoDetail';
import SocialRedirect from './pages/SocialRedirect';

const WEB_STORY_LISTING_PATHS = new Set([
  '/ampstories/web-stories',
  '/web-stories',
  '/webstories',
  '/aurpadho-webstories',
  '/aurpadhowebstories',
]);

const WEB_STORY_PLAYER_PREFIXES = [
  '/ampstories/',
  '/web-story/',
  '/webstory/',
  '/web-stories/player/',
  '/webstories/player/',
  '/webstories/view/',
];

const WEB_STORY_PLAYER_ROUTES = [
  '/ampstories/web-stories/:slug',
  '/ampstories/:type/:slug',
  '/web-story/:storyId',
  '/webstory/:storyId',
  '/web-stories/player/:storyId',
  '/webstories/player/:storyId',
  '/webstories/view/:storyId',
];

function ScrollToTop() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    if (document.documentElement) document.documentElement.scrollTop = 0;
    if (document.body) document.body.scrollTop = 0;
  }, [pathname, search]);

  return null;
}

const normalizePath = (pathname) => pathname.replace(/\/+$/, '') || '/';

function isMappedCategoryPath(pathname) {
  const path = normalizePath(pathname);
  return Boolean(pathToCategory[path]);
}

function CategoryPathRoute() {
  const { category } = useParams();
  return isMappedCategoryPath(`/${category ?? ''}`)
    ? <AurPadhoPage />
    : <Navigate to="/" replace />;
}

function CategoryOrArticleRoute() {
  const { category, slug } = useParams();
  const routePath = `/${[category, slug].filter(Boolean).join('/')}`;
  return isMappedCategoryPath(routePath)
    ? <AurPadhoPage />
    : <CricketArticlePage />;
}

/**
 * Dispatches between State City pages (e.g. /state/maharashtra/nagpur -> AurPadhoPage)
 * and State Article slugs (e.g. /state/maharashtra/article-slug -> CricketArticlePage)
 */
function StateRouteDispatcher() {
  const { stateSlug, citySlug } = useParams();
  const path = normalizePath(`/state/${stateSlug}/${citySlug}`);
  if (pathToCategory[path] || pathToCategory[`/${citySlug}`]) {
    return <AurPadhoPage />;
  }
  return <CricketArticlePage />;
}

export default function App() {
  const location = useLocation();
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('navbharat_theme') === 'dark';
  });

  const currentPath = normalizePath(location.pathname);
  const isWebStoriesListing = WEB_STORY_LISTING_PATHS.has(currentPath);
  const isStoryPlayer = !isWebStoriesListing &&
    WEB_STORY_PLAYER_PREFIXES.some((prefix) => location.pathname.startsWith(prefix));

  useEffect(() => {
    document.body.classList.toggle('dark-mode', darkMode);
    localStorage.setItem('navbharat_theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  return (
    <div className="app-container">
      <ScrollToTop />

      {!isStoryPlayer && <Header darkMode={darkMode} setDarkMode={setDarkMode} />}

      <main className="main-body-content">
        {!isStoryPlayer && <BreakingTicker />}

        <Routes>
          <Route path="/" element={<HomePage />} />

          {/* Dynamic Social Media Routing */}
          <Route path="/social/:platform" element={<SocialRedirect />} />

          <Route path="/aur-padho" element={<AurPadhoPage />} />
          <Route path="/aurpadho" element={<AurPadhoPage />} />
          <Route path="/taazakhabar" element={<AurPadhoPage />} />

          <Route path="/videodetail" element={<Videodetail />} />
          <Route path="/videodetail/:id" element={<Videodetail />} />

          <Route path="/ampstories/web-stories" element={<AurpadhoWebStoriesPage />} />
          <Route path="/web-stories" element={<AurpadhoWebStoriesPage />} />
          <Route path="/webstories" element={<AurpadhoWebStoriesPage />} />
          <Route path="/aurpadho-webstories" element={<AurpadhoWebStoriesPage />} />
          <Route path="/aurpadhowebstories" element={<AurpadhoWebStoriesPage />} />
          {WEB_STORY_PLAYER_ROUTES.map((path) => (
            <Route key={path} path={path} element={<WebStoryViewerPage />} />
          ))}

          <Route path="/state/:stateSlug" element={<AurPadhoPage />} />
          <Route path="/state/:stateSlug/:citySlug" element={<StateRouteDispatcher />} />
          <Route path="/state/:stateSlug/:citySlug/:slug" element={<CricketArticlePage />} />

          <Route path="/news" element={<CricketArticlePage />} />
          <Route path="/news/:slug" element={<CricketArticlePage />} />
          <Route path="/:category/:subSection/:slug" element={<CricketArticlePage />} />
          <Route path="/:category/:slug" element={<CategoryOrArticleRoute />} />
          <Route path="/:category" element={<CategoryPathRoute />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {!isStoryPlayer && <NotificationBell />}
      {!isStoryPlayer && <Footer />}
    </div>
  );
}
