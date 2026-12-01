import React from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { useApi } from '../hooks/useApi';
import MahtariAd from './MahtariAd';

export default function LeadGrid({ data: propData, mahtariAd }) {
  const hasExternalData = propData !== undefined;
  const { data: fetchedData } = useApi((signal) => api.getLeadSection(signal), null, [], !hasExternalData);
  const data = hasExternalData ? propData : fetchedData;
  const heroLeadStory = data?.heroLeadStory;
  const col1CompactStories = data?.col1CompactStories || [];
  const col2Stories = data?.col2Stories || [];
  const col3Stories = data?.col3Stories || [];

  if (!heroLeadStory) {
    return null;
  }

  return (
    <section className="lead-section-wrapper" aria-label="Lead News Stories">
      <div className="center-container">
        <div className="lead-columns-balanced">
          
          {/* =================================================================
              COLUMN 1: Hero Story + 3 Compact Stories (Thumbnail LEFT)
              ================================================================= */}
          <div className="lead-col col-1">
            
            {/* Lead Hero Story */}
            <article className="lead-hero-clean">
              <Link to={heroLeadStory.url || "/news"} className="hero-clean-img-wrap">
                <img 
                  src={heroLeadStory.imageUrl} 
                  alt={heroLeadStory.headline} 
                  loading="eager"
                  onError={(e) => { e.currentTarget.src = '/assets/placeholder.svg'; }}
                />
              </Link>
              <div className="hero-clean-body">
                <h2 className="hero-clean-title">
                  <Link to={heroLeadStory.url || "/news"}>{heroLeadStory.headline}</Link>
                </h2>
                <div className="story-timestamp">{heroLeadStory.time}</div>
              </div>
            </article>

            {/* 3 Compact Stories (Thumb LEFT, Title RIGHT) */}
            <div className="col1-stories-group">
              {col1CompactStories.map((story) => (
                <article key={story.id} className="clean-compact-story thumb-left">
                  <Link to={story.url || "/news"} className="clean-thumb">
                    <img 
                      src={story.imageUrl} 
                      alt={story.headline} 
                      loading="lazy"
                      onError={(e) => { e.currentTarget.src = '/assets/placeholder.svg'; }}
                    />
                  </Link>
                  <div className="clean-content">
                    <h3 className="clean-story-title">
                      <Link to={story.url || "/news"}>{story.headline}</Link>
                    </h3>
                    <div className="story-timestamp">{story.time}</div>
                  </div>
                </article>
              ))}
            </div>

          </div>

          {/* =================================================================
              COLUMN 2: 7 Stacked Stories (Title LEFT, Thumbnail RIGHT)
              ================================================================= */}
          <div className="lead-col col-2">
            <div className="col2-stories-group">
              {col2Stories.map((story) => (
                <article key={story.id} className="clean-compact-story thumb-right">
                  <div className="clean-content">
                    <h3 className="clean-story-title">
                      <Link to={story.url || "/news"}>{story.headline}</Link>
                    </h3>
                    <div className="story-timestamp">{story.time}</div>
                  </div>
                  <Link to={story.url || "/news"} className="clean-thumb">
                    <img 
                      src={story.imageUrl} 
                      alt={story.headline} 
                      loading="lazy"
                      onError={(e) => { e.currentTarget.src = '/assets/placeholder.svg'; }}
                    />
                  </Link>
                </article>
              ))}
            </div>
          </div>

          {/* =================================================================
              COLUMN 3: Mahtari Ad + 3 Compact Stories (Title LEFT, Thumbnail RIGHT)
              ================================================================= */}
          <div className="lead-col col-3">
            
            {/* Sponsored Mahtari Vandan Ad */}
            <div className="col3-ad-container">
              <MahtariAd adData={mahtariAd} />
            </div>

            {/* 3 Compact Stories (Title LEFT, Thumb RIGHT) */}
            <div className="col3-stories-group">
              {col3Stories.map((story) => (
                <article key={story.id} className="clean-compact-story thumb-right">
                  <div className="clean-content">
                    <h3 className="clean-story-title">
                      <Link to={story.url || "/news"}>{story.headline}</Link>
                    </h3>
                    <div className="story-timestamp">{story.time}</div>
                  </div>
                  <Link to={story.url || "/news"} className="clean-thumb">
                    <img 
                      src={story.imageUrl} 
                      alt={story.headline} 
                      loading="lazy"
                      onError={(e) => { e.currentTarget.src = '/assets/placeholder.svg'; }}
                    />
                  </Link>
                </article>
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
