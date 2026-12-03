import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Play } from 'lucide-react';
import SectionStatus from './SectionStatus';
import newsApi from '../api/newsApi';
import { useApiQuery } from '../hooks/useApiQuery';

export default function ViralNews() {
  const { data, loading, error, refetch } = useApiQuery(newsApi.getViralSection, []);
  const viralStories = Array.isArray(data) ? data : [];

  return (
    <section className="news-grid-section" id="viral-news-section" aria-label="Viral News Grid">
      <div className="center-container">
        <div className="section-header">
          <div className="section-title-wrap">
            <span className="section-indicator"></span>
            <h2 className="section-title">वायरल</h2>
          </div>
          <Link to="/viral" className="section-more-link" title="और पढ़ें">
            <span>और पढ़ें</span>
            <ChevronRight size={14} />
          </Link>
        </div>

        {(loading || error) ? (
          <SectionStatus loading={loading} error={error} onRetry={refetch} label="वायरल खबरें" />
        ) : (
          <div className="four-col-grid" data-slot="viral-news-grid">
            {viralStories.map((story) => {
              const detailUrl = `/videodetail/${story.id}`;
              return (
                <article key={story.id} className="news-card-v" data-slot="viral-card">
                  <Link to={detailUrl} className="card-img-wrap">
                    <img
                      src={story.imageUrl}
                      alt={story.headline}
                      loading="lazy"
                      onError={(e) => { e.currentTarget.src = '/assets/placeholder.svg'; }}
                    />

                    <div className="video-play-overlay">
                      <div className="play-circle">
                        <Play size={18} fill="#ffffff" color="#ffffff" style={{ marginLeft: '2px' }} />
                      </div>
                    </div>

                    <span className="video-duration">{story.duration}</span>
                  </Link>

                  <div className="card-v-body">
                    <span className="card-badge-pill">{story.section}</span>
                    <h3 className="card-v-title">
                      <Link to={detailUrl}>{story.headline}</Link>
                    </h3>
                    <div className="card-meta">
                      <span className="card-author">{story.author}</span>
                      <span>•</span>
                      <span className="card-time">{story.time}</span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
