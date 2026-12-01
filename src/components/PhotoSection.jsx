import React from 'react';
import { Link } from 'react-router-dom';
import { photoData } from '../data/photos';

const slugify = (value = '') => String(value)
  .normalize('NFKD')
  .toLowerCase()
  .trim()
  .replace(/[^\p{L}\p{N}]+/gu, '-')
  .replace(/^-|-$/g, '');

export const getPhotoSlug = (item) => {
  if (item.slug) return slugify(item.slug);
  if (item.url) {
    const pathSlug = item.url.split(/[?#]/)[0].split('/').filter(Boolean).pop();
    if (pathSlug) return slugify(pathSlug);
  }
  return slugify(item.title || item.headline || item.id);
};

export default function PhotoSection() {
  return (
    <section className="photo-section" aria-label="फोटो">
      <div className="center-container">
        <div className="photo-inner-wrapper">
          <div className="section-header-row">
            <h2 className="section-title-bold"><span className="accent-bar">|</span><span>फोटो</span></h2>
            <Link to="/photo" className="black-more-pill">और पढ़ें</Link>
          </div>
          <div className="photo-grid-4col">
            {photoData.map((item) => {
              const slug = getPhotoSlug(item);
              return (
                <article key={item.id ?? slug} className="photo-card">
                  <Link to={`/photos/${encodeURIComponent(slug)}`} className="photo-img-link" title={item.title || item.headline}>
                    <div className="photo-img-wrap">
                      <img src={item.imageUrl} alt={item.title || item.headline || 'फोटो'} loading="lazy"
                        onError={(event) => { event.currentTarget.src = '/assets/placeholder.svg'; }} />
                    </div>
                    {(item.title || item.headline) && <h3 className="photo-card-title">{item.title || item.headline}</h3>}
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
