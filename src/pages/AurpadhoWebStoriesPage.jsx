import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { aurPadhoWebStoriesList } from '../data/aurPadhoWebStories';

const INITIAL_VISIBLE_COUNT = 12;
const LOAD_MORE_COUNT = 6;
const WEB_STORY_PLAYER_BASE = '/ampstories/web-stories';

function getStoryUrl(story) {
  if (story.url) return story.url;

  const identifier = story.slug ?? story.id;
  return identifier == null
    ? WEB_STORY_PLAYER_BASE
    : `${WEB_STORY_PLAYER_BASE}/${encodeURIComponent(identifier)}`;
}

function hideBrokenImage(event) {
  event.currentTarget.style.display = 'none';
}

export default function AurpadhoWebStoriesPage() {
  const location = useLocation();
  const [visibleState, setVisibleState] = useState(() => ({
    locationKey: location.key,
    count: INITIAL_VISIBLE_COUNT,
  }));
  const visibleCount = visibleState.locationKey === location.key
    ? visibleState.count
    : INITIAL_VISIBLE_COUNT;

  useEffect(() => {
    document.title = 'वेब स्टोरीज़ | नवभारत';
  }, []);

  const displayedStories = useMemo(
    () => aurPadhoWebStoriesList.slice(0, visibleCount),
    [visibleCount],
  );

  const handleLoadMore = () => {
    setVisibleState((previous) => {
      const currentCount = previous.locationKey === location.key
        ? previous.count
        : INITIAL_VISIBLE_COUNT;

      return {
        locationKey: location.key,
        count: Math.min(currentCount + LOAD_MORE_COUNT, aurPadhoWebStoriesList.length),
      };
    });
  };

  return (
    <div className="ws-page-wrapper" data-testid="aurpadho-webstories-page">
      <div className="wrap">
        <h1 className="section-title">वेब स्टोरीज़</h1>

        <section className="stories" id="stories" aria-label="वेब स्टोरीज़">
          {displayedStories.map((story, index) => {
            const headline = story.headline || story.title || 'वेब स्टोरी';

            return (
              <Link
                key={story.id ?? story.slug ?? story.url ?? `${headline}-${index}`}
                to={getStoryUrl(story)}
                className="story"
                title={headline}
                aria-label={`${headline} पढ़ें`}
              >
                <div
                  className="ph"
                  style={{ background: story.gradient || 'linear-gradient(135deg, #e31b23, #7c2d92)' }}
                  aria-hidden="true"
                />

                {story.imageUrl && (
                  <img
                    src={story.imageUrl}
                    alt={headline}
                    loading="lazy"
                    decoding="async"
                    onError={hideBrokenImage}
                  />
                )}

                <div className="cap">{headline}</div>
              </Link>
            );
          })}
        </section>

        {visibleCount < aurPadhoWebStoriesList.length && (
          <button
            type="button"
            className="more"
            onClick={handleLoadMore}
          >
            और पढ़ें
          </button>
        )}
      </div>
    </div>
  );
}

export { AurpadhoWebStoriesPage as aurpadhoWebStoriesPage };
