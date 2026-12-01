import React from 'react';
import { api } from '../services/api';
import { useApi } from '../hooks/useApi';

export default function MahtariAd() {
  const { data: ads } = useApi((signal) => api.getAds(signal), null, []);
  const ad = ads?.mahtari || {
    imageUrl: '/assets/mahtari-ad.jpg',
    alt: 'महतारी वंदन योजना',
    href: '#',
  };

  return (
    <div className="mahtari-ad-banner-box">
      <div className="ad-corner-badge">
        <span className="ad-info-icon">ⓘ</span>
      </div>
      <a href={ad.href} className="mahtari-ad-link" aria-label={ad.alt}>
        <img 
          src={ad.imageUrl} 
          alt={ad.alt} 
          className="mahtari-ad-img"
          loading="eager"
        />
      </a>
    </div>
  );
}
