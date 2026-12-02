import React from 'react';
import { Link } from 'react-router-dom';
import SectionStatus from './SectionStatus';
import newsApi from '../api/newsApi';
import { useApiQuery } from '../hooks/useApiQuery';

export default function DharmSection() {
  const { data, loading, error, refetch } = useApiQuery(newsApi.getDharmSection, []);
  const dharmData = Array.isArray(data) ? data : [];
  const topRow = dharmData.slice(0, 3);
  const bottomRow = dharmData.slice(3, 5);

  return (
    <section className="dharm-section" aria-label="धर्म">
      <div className="center-container">

        {/* Section Header: Left Title with Red Bar, Right Pill 'और पढ़ें' */}
        <div className="section-header-row">
          <h2 className="section-title-bold">
            <span className="accent-bar">|</span>
            <span>धर्म</span>
          </h2>
          <Link
            to="/dharm"
            className="black-more-pill"
          >
            और पढ़ें
          </Link>
        </div>

        {(loading || error) ? (
          <SectionStatus loading={loading} error={error} onRetry={refetch} label="धर्म समाचार" />
        ) : (
          <>
            {/* Top Row: 3 cards */}
            <div className="dharm-grid">
              {topRow.map((item) => (
                <article key={item.id} className="dharm-card">
                  <Link to={item.url || '/dharm'} className="dharm-img-link">
                    <div className="dharm-img-wrap">
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        loading="lazy"
                        onError={(e) => { e.currentTarget.src = '/assets/placeholder.svg'; }}
                      />
                    </div>
                  </Link>
                  <div className="dharm-body">
                    <h3 className="dharm-title">
                      <Link to={item.url || '/dharm'}>{item.title}</Link>
                    </h3>
                    <div className="dharm-time">{item.time}</div>
                  </div>
                </article>
              ))}
            </div>

            {/* Bottom Row: 2 centered cards */}
            <div className="dharm-grid dharm-grid-bottom">
              {bottomRow.map((item) => (
                <article key={item.id} className="dharm-card">
                  <Link to={item.url || '/dharm'} className="dharm-img-link">
                    <div className="dharm-img-wrap">
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        loading="lazy"
                        onError={(e) => { e.currentTarget.src = '/assets/placeholder.svg'; }}
                      />
                    </div>
                  </Link>
                  <div className="dharm-body">
                    <h3 className="dharm-title">
                      <Link to={item.url || '/dharm'}>{item.title}</Link>
                    </h3>
                    <div className="dharm-time">{item.time}</div>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}

      </div>
    </section>
  );
}
