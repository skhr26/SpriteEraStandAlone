import React from 'react';
import { Link } from 'react-router-dom';
import SectionStatus from './SectionStatus';
import newsApi from '../api/newsApi';
import { useApiQuery } from '../hooks/useApiQuery';

export default function EntertainmentSection() {
  const { data, loading, error, refetch } = useApiQuery(newsApi.getEntertainmentSection, []);
  const entertainmentData = Array.isArray(data) ? data : [];

  return (
    <section className="entertainment-section" aria-label="मनोरंजन">
      <div className="center-container">

        {/* Section Header: Left Title with Red Bar, Right Pill 'और पढ़ें' */}
        <div className="section-header-row">
          <h2 className="section-title-bold">
            <span className="accent-bar">|</span>
            <span>मनोरंजन</span>
          </h2>
          <Link
            to="/entertainment"
            className="black-more-pill"
          >
            और पढ़ें
          </Link>
        </div>

        {(loading || error) ? (
          <SectionStatus loading={loading} error={error} onRetry={refetch} label="मनोरंजन समाचार" />
        ) : (
          /* 4x2 Grid */
          <div className="entertainment-grid-4col">
            {entertainmentData.map((item) => (
              <article key={item.id} className="entertainment-card">
                <Link to={item.url || '/entertainment'} className="ent-img-link">
                  <div className="ent-img-wrap">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      loading="lazy"
                      onError={(e) => { e.currentTarget.src = '/assets/placeholder.svg'; }}
                    />
                  </div>
                </Link>
                <div className="ent-card-body">
                  <h3 className="ent-card-title">
                    <Link to={item.url || '/entertainment'}>{item.title}</Link>
                  </h3>
                  <div className="ent-card-time">{item.time}</div>
                </div>
              </article>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
