import React from 'react';

export default function MahtariAd({ ad }) {
  return (
    <div className="mahtari-ad-banner-box">
      <div className="ad-corner-badge">
        <span className="ad-info-icon">ⓘ</span>
      </div>
      <a href={ad?.href || '#'} className="mahtari-ad-link" aria-label={ad?.alt || 'महतारी वंदन योजना'}>
        <img
          src={ad?.imageUrl || '/assets/mahtari-ad.jpg'}
          alt={ad?.alt || 'महतारी वंदन योजना'}
          className="mahtari-ad-img"
          loading="eager"
        />
      </a>
    </div>
  );
}
