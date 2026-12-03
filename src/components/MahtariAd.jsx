import React from 'react';
import newsApi from '../api/newsApi';
import { useApiQuery } from '../hooks/useApiQuery';

export default function MahtariAd() {
  const { data: adsData } = useApiQuery(newsApi.getAds, []);
  const mahtari = adsData?.mahtari;

  return (
    <div className="mahtari-ad-banner-box">
      <div className="ad-corner-badge">
        <span className="ad-info-icon">ⓘ</span>
      </div>
      <a href={mahtari?.href || '#'} className="mahtari-ad-link" aria-label={mahtari?.alt || 'महतारी वंदन योजना'}>
        <img
          src={mahtari?.imageUrl || '/assets/mahtari-ad.jpg'}
          alt={mahtari?.alt || 'महतारी वंदन योजना'}
          className="mahtari-ad-img"
          loading="eager"
        />
      </a>
    </div>
  );
}
