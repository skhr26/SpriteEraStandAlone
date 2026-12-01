import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { useApi } from '../hooks/useApi';
import { getRouteForCategory } from '../data/routeMap';

export default function StateNews({ data: propData }) {
  const hasExternalData = propData !== undefined;
  const [activeTab, setActiveTab] = useState('maharashtra');
  const { data: fetchedOverview } = useApi(
    (signal) => api.getStatesOverview(signal),
    null,
    [],
    !hasExternalData
  );
  const statesOverview = hasExternalData ? propData : fetchedOverview;
  const [stateCache, setStateCache] = useState({});

  const statesList = statesOverview?.statesList || [];

  useEffect(() => {
    if (statesOverview?.stateNewsData) {
      setStateCache(statesOverview.stateNewsData);
    }
  }, [statesOverview]);

  const handleTabChange = async (stateId) => {
    setActiveTab(stateId);
    try {
      const freshStateData = await api.getStateNewsById(stateId);
      setStateCache((prev) => ({ ...prev, [stateId]: freshStateData }));
    } catch {
      // Keep cached data if network call fails
    }
  };

  const currentState = stateCache[activeTab] || stateCache.maharashtra || { cards: [], compact: [], name: 'महाराष्ट्र' };

  return (
    <section className="state-section-container" aria-label="राज्य विशेष समाचार">
      <div className="center-container">
        
        {/* Section Header: Red Bar + Title on Left, Horizontal Line in Middle, 'और पढ़ें' on Right */}
        <div className="section-header-divider-row">
          <div className="section-title-wrap">
            <span className="section-indicator"></span>
            <h2 className="section-title">राज्य</h2>
          </div>
          <div className="header-h-line"></div>
          <Link 
            to={currentState ? getRouteForCategory(currentState.name) : '/state/maharashtra'} 
            className="ws-pill-more-btn"
            title="और पढ़ें"
          >
            और पढ़ें
          </Link>
        </div>

        {/* Layout: Left Vertical State Tabs + Right News Grid */}
        <div className="state-layout-row">
          
          {/* Left Vertical State Tab Menu */}
          <aside className="state-sidebar-tabs">
            <ul className="state-tab-list">
              {statesList.map((state) => {
                const isActive = activeTab === state.id;
                return (
                  <li key={state.id} className="state-tab-item">
                    <button
                      className={`state-tab-button ${isActive ? 'active' : ''}`}
                      onClick={() => handleTabChange(state.id)}
                    >
                      <span className="state-tab-name">{state.name}</span>
                      {isActive && (
                        <svg 
                          className="tab-active-arrow-svg" 
                          width="9" 
                          height="12" 
                          viewBox="0 0 9 12" 
                          fill="currentColor" 
                          aria-hidden="true"
                        >
                          <path d="M0 0.5L9 6L0 11.5V0.5Z" />
                        </svg>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </aside>

          {/* Right State News Content: 4 Cards (2x2) + 1 Column with 2 Compact Stories */}
          <div className="state-content-grid">
            
            {/* 4 Big News Cards in 2 Columns */}
            <div className="state-cards-grid">
              {currentState.cards.map((card) => {
                const cardUrl = card.url || `/state/${activeTab}/${card.id}`;
                return (
                  <article key={card.id} className="state-lead-card">
                    <Link to={cardUrl} className="state-card-thumb-wrap">
                      <img 
                        src={card.imageUrl} 
                        alt={card.title} 
                        loading="lazy"
                        onError={(e) => { e.currentTarget.src = '/assets/placeholder.svg'; }}
                      />
                    </Link>
                    <div className="state-card-body">
                      <h3 className="state-card-title">
                        <Link to={cardUrl}>{card.title}</Link>
                      </h3>
                      <div className="state-card-meta">
                        <span className="state-author">{card.author}</span>
                        <span className="state-meta-bullet">·</span>
                        <span className="state-time">{card.time}</span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Right-most 1 Column: 2 Compact Stories */}
            <div className="state-compact-col">
              {currentState.compact.map((story) => {
                const storyUrl = story.url || `/state/${activeTab}/${story.id}`;
                return (
                  <article key={story.id} className="state-compact-story">
                    <Link to={storyUrl} className="state-compact-thumb">
                      <img 
                        src={story.imageUrl} 
                        alt={story.title} 
                        loading="lazy"
                        onError={(e) => { e.currentTarget.src = '/assets/placeholder.svg'; }}
                      />
                    </Link>
                    <div className="state-compact-body">
                      <h3 className="state-compact-title">
                        <Link to={storyUrl}>{story.title}</Link>
                      </h3>
                      <div className="state-card-meta">
                        <span className="state-author">{story.author}</span>
                        <span className="state-meta-bullet">·</span>
                        <span className="state-time">{story.time}</span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
