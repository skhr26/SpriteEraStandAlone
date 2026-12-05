import { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { FaFacebookF, FaLinkedinIn, FaRegCopy, FaTelegramPlane, FaWhatsapp } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { photoData } from '../data/photos.js';


const slugify = (value = '') => String(value).normalize('NFKD').toLowerCase().trim()
    .replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');
const itemSlug = (item) => slugify(item.slug || item.url?.split(/[?#]/)[0].split('/').filter(Boolean).pop() || item.title || item.headline || item.id);
const imageUrl = (image) => typeof image === 'string' ? image : image?.imageUrl || image?.url || image?.src || '';

function PhotoImage({ src, alt, className = '', loading = 'lazy' }) {
    const [failed, setFailed] = useState(!src);
    useEffect(() => setFailed(!src), [src]);
    if (failed) return <span className={`${className} photo-image-placeholder`} role="img" aria-label={alt || 'फोटो जल्द जोड़ी जाएगी'}>फोटो जोड़ें</span>;
    return <img className={className} src={src} alt={alt || ''} loading={loading} onError={() => setFailed(true)} />;
}

function ShareButtons() {
    const pageUrl = typeof window !== 'undefined' ? window.location.href : '';
    const url = encodeURIComponent(pageUrl);
    const copyLink = async () => { try { await navigator.clipboard.writeText(pageUrl); } catch { /* Clipboard may be unavailable. */ } };
    return <div className="photo-story-share" aria-label="इस खबर को शेयर करें">
        <a href={`https://wa.me/?text=${url}`} aria-label="WhatsApp"><FaWhatsapp /></a>
        <a href={`https://twitter.com/intent/tweet?url=${url}`} aria-label="X"><FaXTwitter /></a>
        <a href={`https://www.facebook.com/sharer/sharer.php?u=${url}`} aria-label="Facebook"><FaFacebookF /></a>
        <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${url}`} aria-label="LinkedIn"><FaLinkedinIn /></a>
        <a href={`https://t.me/share/url?url=${url}`} aria-label="Telegram"><FaTelegramPlane /></a>
        <button type="button" onClick={copyLink} aria-label="लिंक कॉपी करें"><FaRegCopy /></button>
    </div>;
}

export default function PhotoDetail() {
    const { slug = '' } = useParams();
    let decodedSlug = slug;
    try { decodedSlug = decodeURIComponent(slug); } catch { /* Keep the route slug. */ }

    const story = photoData.find((item) => [itemSlug(item), item.slug, item.id, item.title, item.headline,
    item.url?.split(/[?#]/)[0].split('/').filter(Boolean).pop()]
        .some((value) => value != null && slugify(value) === slugify(decodedSlug)));
    if (!story) return <Navigate to="/" replace />;

    const headline = story.headline || story.title || 'फोटो गैलरी';
    const rawPhotos = story.photos || story.gallery || story.images || story.galleryImages || [];
    const photos = rawPhotos.map((photo) => ({
        imageUrl: imageUrl(photo),
        alt: typeof photo === 'string' ? headline : photo.alt || photo.title || headline,
        caption: typeof photo === 'string' ? '' : photo.caption || photo.description || ''
    })).filter((photo) => photo.imageUrl);
    const heroUrl = story.featuredImage || story.imageUrl || photos[0]?.imageUrl;
    if (heroUrl && !photos.some((photo) => photo.imageUrl === heroUrl)) {
        photos.unshift({ imageUrl: heroUrl, alt: headline, caption: story.imageCaption || '' });
    }

    const related = (story.relatedStories?.length
        ? story.relatedStories.map((id) => photoData.find((item) => item.id === id)).filter(Boolean)
        : photoData.filter((item) => item !== story)).slice(0, 5);
    const inlineArticles = story.inlineArticles || [];
    const galleryItems = [];
    photos.slice(1).forEach((photo, index) => {
        galleryItems.push({ type: 'photo', photo, index });
        if (inlineArticles[index]) galleryItems.push({ type: 'article', article: inlineArticles[index], index });
    });
    inlineArticles.slice(Math.max(0, photos.length - 1)).forEach((article, index) => {
        galleryItems.push({ type: 'article', article, index: photos.length + index });
    });

    return <main className="photo-story-page">
        <div className="photo-story-container">
            <nav className="photo-story-breadcrumb" aria-label="Breadcrumb">
                <Link to="/">होम</Link><span>›</span><Link to="/photo">फोटो</Link><span>›</span><span>{headline}</span>
            </nav>
            <div className="photo-story-grid">
                <article className="photo-story-main">
                    <span className="photo-story-kicker">{story.category || 'फोटो गैलरी'}</span>
                    <h1 className="photo-story-title">{headline}</h1>
                    {(story.subHeadline || story.description) && <p className="photo-story-deck">{story.subHeadline || story.description}</p>}

                    {photos.length ? <>
                        <figure className="photo-story-hero">
                            <PhotoImage src={photos[0].imageUrl} alt={photos[0].alt} loading="eager" />
                            {photos[0].caption && <figcaption>{photos[0].caption}</figcaption>}
                        </figure>
                        <div className="photo-story-byline">
                            <div className="photo-story-author"><span className="photo-story-avatar">न</span><span>
                                <strong>{story.author || 'नवभारत लाइव डेस्क'}</strong>
                                {(story.publishDate || story.date || story.time) && <small>अपडेट : {story.publishDate || story.date || story.time}</small>}
                            </span></div>
                            <ShareButtons />
                        </div>
                        {story.intro && <p className="photo-story-intro">{story.intro}</p>}
                        <div className="photo-story-gallery">
                            {galleryItems.map((item, index) => item.type === 'photo'
                                ? <figure className="photo-story-gallery-item" key={`photo-${item.index}`}>
                                    <PhotoImage src={item.photo.imageUrl} alt={item.photo.alt || `${headline} तस्वीर ${item.index + 2}`} />
                                    {item.photo.caption && <figcaption>{item.photo.caption}</figcaption>}
                                </figure>
                                : <section className="photo-story-inline-card" key={`article-${item.index}`}>
                                    <span className="inline-card-label">{item.article.label || 'यह भी जानें'}</span>
                                    {item.article.title && <h2>{item.article.title}</h2>}
                                    {(item.article.text || item.article.description) && <p>{item.article.text || item.article.description}</p>}
                                    {item.article.url && <a href={item.article.url}>पूरी खबर पढ़ें <span aria-hidden="true">→</span></a>}
                                </section>)}
                        </div>
                    </> : <p className="photo-story-empty">इस फोटो गैलरी की तस्वीरें अभी उपलब्ध नहीं हैं।</p>}

                    {story.tags?.length > 0 && <div className="photo-story-tags">{story.tags.map((tag) =>
                        <Link key={tag} to={`/search?q=${encodeURIComponent(tag)}`}>#{tag}</Link>)}</div>}
                </article>

                <aside className="photo-story-sidebar" aria-label="संबंधित खबरें">
                    <h2>संबंधित खबरें</h2>
                    {related.map((item) => {
                        const thumbnail = item.imageUrl || item.featuredImage || item.photos?.[0];
                        const href = item.url || `/photos/${encodeURIComponent(itemSlug(item))}`;
                        return <Link to={href} className="photo-related-card" key={item.id || itemSlug(item)}>
                            <PhotoImage className="photo-related-image" src={imageUrl(thumbnail)} alt={item.title || item.headline || ''} />
                            <span className="photo-related-copy">
                                <strong>{item.headline || item.title}</strong>
                                {(item.author || item.time || item.publishDate) && <small>{item.author ? `${item.author} · ` : ''}{item.time || item.publishDate}</small>}
                            </span>
                        </Link>;
                    })}
                </aside>
            </div>
        </div>
    </main>;
}

