import { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useLocation, useParams, useSearchParams } from 'react-router-dom';
import { getCategoryFromPath } from '../data/routeMap';
import SectionStatus from '../components/SectionStatus';
import newsApi from '../api/newsApi';
import { useApiQuery } from '../hooks/useApiQuery';

const INITIAL_VISIBLE_COUNT = 9;
const LOAD_MORE_COUNT = 6;
const ASTRO_TITLES = new Set([
  'एस्ट्रो',
  'दैनिक राशिफल',
  'साप्ताहिक राशिफल',
  'पंचांग',
  'अंकज्योतिष',
]);

function handleImageError(event) {
  event.currentTarget.onerror = null;
  event.currentTarget.src = '/assets/placeholder.svg';
}

export default function AurPadhoPage() {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const { category: categorySlug, slug, stateSlug, citySlug } = useParams();
  const [visibleState, setVisibleState] = useState(() => ({
    locationKey: location.key,
    count: INITIAL_VISIBLE_COUNT,
  }));
  const visibleCount = visibleState.locationKey === location.key
    ? visibleState.count
    : INITIAL_VISIBLE_COUNT;

  // Build the current category URL from route params, with legacy paths as fallback.
  const routePath = stateSlug
    ? `/state/${stateSlug}${citySlug ? `/${citySlug}` : ''}`
    : categorySlug
      ? `/${categorySlug}${slug ? `/${slug}` : ''}`
      : location.pathname;

  // Resolve the heading from the dynamic route or legacy query/state values.
  const rawParam = searchParams.get('category') || searchParams.get('title') || location.state?.category;
  const categoryTitle = getCategoryFromPath(routePath, rawParam);

  // Detect if current route belongs to Astro / Horoscope
  const pathname = routePath.toLowerCase();
  const isAstro = ASTRO_TITLES.has(categoryTitle) ||
    pathname.startsWith('/astro') ||
    pathname.includes('rashifal') ||
    pathname.includes('panchang');

  const feedType = isAstro ? 'astro' : 'news';
  const activeSlug = slug || categorySlug;
  const { data, loading, error, refetch } = useApiQuery(
    (opts) => newsApi.getCategoryPage({ slug: activeSlug, type: feedType }, opts),
    [activeSlug, feedType]
  );

  const leadFeatured = data?.leadFeatured;
  const leadCol1List = data?.leadCol1List || [];
  const leadCol2List = data?.leadCol2List || [];
  const leadCol3List = data?.leadCol3List || [];
  const gridArticles = useMemo(() => data?.gridArticles || [], [data?.gridArticles]);

  useEffect(() => {
    document.title = `${categoryTitle} - Navbharat Live`;
  }, [categoryTitle]);

  const displayedArticles = useMemo(
    () => gridArticles.slice(0, visibleCount),
    [gridArticles, visibleCount],
  );

  // If visiting Web Stories, route directly to the dedicated Web Stories page
  if (categoryTitle === 'वेब स्टोरीज़' || categoryTitle === 'वेब स्टोरीज' || routePath.includes('web-stories')) {
    return <Navigate to="/ampstories/web-stories" replace />;
  }

  const handleLoadMore = () => {
    setVisibleState({
      locationKey: location.key,
      count: Math.min(visibleCount + LOAD_MORE_COUNT, gridArticles.length),
    });
  };

  return (
    <div className="taza-khabar-page" data-testid="aur-padho-page">

      {/* ── 1. Top Leaderboard Ad Placeholder ── */}
      <div className="center-container taza-top-ad-container">
        <div className="taza-top-ad-box" aria-label="Advertisement Banner"></div>
      </div>

      {/* ── 2. Page Header & Breadcrumb: "होम › [Dynamic Section Title]" ── */}
      <div className="center-container taza-header-container">
        <nav className="taza-breadcrumb-nav" aria-label="Breadcrumb">
          <Link to="/" className="taza-breadcrumb-link">
            होम
          </Link>
          <span className="taza-breadcrumb-separator">›</span>
          <span className="taza-breadcrumb-current">{categoryTitle}</span>
        </nav>
        <h1 className="taza-main-title">
          <span className="taza-red-accent">|</span>
          <span>{categoryTitle}</span>
        </h1>
      </div>

      {(loading || error || !leadFeatured) ? (
        <SectionStatus loading={loading} error={error} onRetry={refetch} label={categoryTitle} />
      ) : (
        <>
          {/* ── 3. Top 3-Column Lead Section ── */}
          <div className="center-container taza-lead-section">
            <div className="taza-lead-3col-grid">

              {/* ── Column 1: Featured Story + 3 Compact Stories ── */}
              <div className="taza-col-1">
                {/* Featured Big Card */}
                <div
                  data-test-id="story-card"
                  className="arr--story-card with-rounded-corners storycard-m_card__KJwRa taza-feat-card"
                >
                  <Link
                    data-test-id="arr--hero-image"
                    aria-label="fallback-hero-image"
                    className="arr--hero-image with-rounded-corners hero-image-m_hero-image__3lraV taza-hero-image"
                    to={leadFeatured.url}
                  >
                    <div className="hero-image-m_image-wrapper__2EIzt taza-image-wrapper">
                      <figure
                        className="arr--responsive-hero-image with-rounded-corners hero-image-m_image__1mz0U taza-responsive-figure"
                        style={{ paddingTop: '56.25%' }}
                      >
                        <img
                          src={leadFeatured.imageUrl || '/assets/placeholder.svg'}
                          alt={leadFeatured.title}
                          className="qt-image arr-image-placeholder taza-feat-img"
                          loading="eager"
                          fetchPriority="high"
                          decoding="async"
                          onError={handleImageError}
                        />
                      </figure>
                    </div>
                  </Link>

                  <div
                    data-test-id="story-card-content"
                    className="arr--content-wrapper with-rounded-corners taza-content-wrapper"
                  >
                    <div className="arr--default-story-content" data-test-id="default-story-content">
                      <div data-test-id="headline" className="arrow-component arr--headline">
                        <Link aria-label="headline" to={leadFeatured.url}>
                          <h2 className="taza-feat-title">
                            {leadFeatured.title}
                          </h2>
                        </Link>
                      </div>
                      <div className="arr--author-time taza-author-time">
                        <div data-test-id="publish-time" className="time arr--publish-time">
                          <div>
                            <time className="arr__timeago">{leadFeatured.time}</time>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Sub-stories below featured card (Thumbnail Left, Text Right) */}
                <div className="taza-col1-sublist">
                  {leadCol1List.map((item) => (
                    <article key={item.id} className="taza-compact-item left-thumb">
                      <Link to={item.url} className="taza-compact-thumb-wrap">
                        <img
                          src={item.imageUrl || '/assets/placeholder.svg'}
                          alt={item.title}
                          className="taza-compact-thumb"
                          loading="lazy"
                          decoding="async"
                          onError={handleImageError}
                        />
                      </Link>
                      <div className="taza-compact-body">
                        <h3 className="taza-compact-title">
                          <Link to={item.url}>{item.title}</Link>
                        </h3>
                        <div className="taza-compact-time">{item.time}</div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              {/* ── Column 2: 6 Stories Feed (Text Left, Thumbnail Right) ── */}
              <div className="taza-col-2">
                <div className="taza-col2-feed">
                  {leadCol2List.map((item) => (
                    <article key={item.id} className="taza-compact-item right-thumb">
                      <div className="taza-compact-body">
                        <h3 className="taza-compact-title">
                          <Link to={item.url}>{item.title}</Link>
                        </h3>
                        <div className="taza-compact-time">{item.time}</div>
                      </div>
                      <Link to={item.url} className="taza-compact-thumb-wrap">
                        <img
                          src={item.imageUrl || '/assets/placeholder.svg'}
                          alt={item.title}
                          className="taza-compact-thumb"
                          loading="lazy"
                          decoding="async"
                          onError={handleImageError}
                        />
                      </Link>
                    </article>
                  ))}
                </div>
              </div>

              {/* ── Column 3: 300x250 Ad Placeholder + 2 Stories ── */}
              <div className="taza-col-3">
                {/* 300x250 Rectangle Ad Box */}
                <div className="taza-side-ad-box" aria-label="Square Advertisement"></div>

                {/* 2 Compact Stories (Text Left, Thumbnail Right) */}
                <div className="taza-col3-feed">
                  {leadCol3List.map((item) => (
                    <article key={item.id} className="taza-compact-item right-thumb">
                      <div className="taza-compact-body">
                        <h3 className="taza-compact-title">
                          <Link to={item.url}>{item.title}</Link>
                        </h3>
                        <div className="taza-compact-time">{item.time}</div>
                      </div>
                      <Link to={item.url} className="taza-compact-thumb-wrap">
                        <img
                          src={item.imageUrl || '/assets/placeholder.svg'}
                          alt={item.title}
                          className="taza-compact-thumb"
                          loading="lazy"
                          decoding="async"
                          onError={handleImageError}
                        />
                      </Link>
                    </article>
                  ))}
                </div>
              </div>

            </div>
          </div>

          {/* ── 4. 3x3 Articles Grid ── */}
          <div className="center-container taza-grid-section">
            <div className="taza-articles-grid">
              {displayedArticles.map((article) => (
                <div
                  key={article.id}
                  data-test-id="story-card"
                  className="arr--story-card with-rounded-corners storycard-m_card__KJwRa storycard-m_default-card__1-POn taza-story-card"
                >
                  <Link
                    data-test-id="arr--hero-image"
                    aria-label="fallback-hero-image"
                    className="arr--hero-image with-rounded-corners hero-image-m_hero-image__3lraV taza-hero-image"
                    to={article.url}
                  >
                    <div className="hero-image-m_image-wrapper__2EIzt taza-image-wrapper">
                      <figure
                        className="arr--responsive-hero-image with-rounded-corners hero-image-m_image__1mz0U taza-responsive-figure"
                        style={{ paddingTop: '56.25%' }}
                      >
                        <img
                          src={article.imageUrl || '/assets/placeholder.svg'}
                          alt={article.title}
                          className="qt-image arr-image-placeholder taza-card-img"
                          loading="lazy"
                          decoding="async"
                          onError={handleImageError}
                        />
                      </figure>
                      <div className="hero-image-m_icon-wrapper__3ogj_"></div>
                    </div>
                  </Link>

                  <div
                    data-test-id="story-card-content"
                    className="arr--content-wrapper with-rounded-corners storycardContent-m_wrapper__TEmfA taza-content-wrapper"
                  >
                    <div className="arr--default-story-content" data-test-id="default-story-content">
                      <div data-test-id="headline" className="arrow-component arr--headline">
                        <Link aria-label="headline" to={article.url}>
                          <h3 className="headline-m_headline__3_NhV taza-headline">
                            {article.title}
                          </h3>
                        </Link>
                      </div>

                      <div className="arr--author-time author-with-timestamp-m_author-time-wrapper__G7_eI taza-author-time">
                        {article.author && (
                          <span className="taza-author-name">{article.author}</span>
                        )}
                        {article.author && <span className="author-timestamp-bullet">•</span>}
                        <div data-test-id="publish-time" className="time arr--publish-time timestamp-m_time__2v46i">
                          <div>
                            <time className="arr__timeago">{article.time}</time>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* ── 5. "और पढ़ें" (Load More) Button ── */}
            {visibleCount < gridArticles.length && (
              <div className="taza-load-more-wrap">
                <button
                  type="button"
                  className="taza-load-more-btn"
                  onClick={handleLoadMore}
                >
                  और पढ़ें
                </button>
              </div>
            )}
          </div>
        </>
      )}

    </div>
  );
}
