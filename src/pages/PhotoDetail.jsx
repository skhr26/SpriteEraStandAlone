import { Link, Navigate, useParams } from 'react-router-dom';
import { FaFacebookF, FaLinkedinIn, FaRegCopy, FaTelegramPlane, FaWhatsapp } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { photoData } from '../data/photos';

const slugify = (value = '') => String(value).normalize('NFKD').toLowerCase().trim()
    .replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');
const itemSlug = (item) => slugify(item.slug || item.url?.split(/[?#]/)[0].split('/').filter(Boolean).pop() || item.title || item.headline || item.id);
const getImageUrl = (image) => typeof image === 'string' ? image : image?.imageUrl || image?.url || image?.src || '';

function ShareButtons() {
    const pageUrl = typeof window !== 'undefined' ? window.location.href : '';
    const copyLink = async () => { try { await navigator.clipboard.writeText(pageUrl); } catch { /* clipboard unavailable */ } };
    const url = encodeURIComponent(pageUrl);
    return <div className="photo-story-share" aria-label="इस खबर को शेयर करें">
        <a className="photo-share-button whatsapp" href={`https://wa.me/?text=${url}`} aria-label="WhatsApp"><FaWhatsapp /></a>
        <a className="photo-share-button x" href={`https://twitter.com/intent/tweet?url=${url}`} aria-label="X"><FaXTwitter /></a>
        <a className="photo-share-button facebook" href={`https://www.facebook.com/sharer/sharer.php?u=${url}`} aria-label="Facebook"><FaFacebookF /></a>
        <a className="photo-share-button linkedin" href={`https://www.linkedin.com/sharing/share-offsite/?url=${url}`} aria-label="LinkedIn"><FaLinkedinIn /></a>
        <a className="photo-share-button telegram" href={`https://t.me/share/url?url=${url}`} aria-label="Telegram"><FaTelegramPlane /></a>
        <button className="photo-share-button copy" type="button" onClick={copyLink} aria-label="लिंक कॉपी करें"><FaRegCopy /></button>
    </div>;
}

export default function PhotoDetail() {
    const { slug = '' } = useParams();
    let decodedSlug = slug;
    try { decodedSlug = decodeURIComponent(slug); } catch { /* keep route slug */ }
    const story = photoData.find((item) => {
        const values = [itemSlug(item), item.slug, item.id, item.title, item.headline];
        if (item.url) values.push(item.url.split(/[?#]/)[0].split('/').filter(Boolean).pop());
        return values.some((value) => value != null && slugify(value) === slugify(decodedSlug));
    });
    if (!story) return <Navigate to="/" replace />;

    const rawPhotos = story.photos || story.gallery || story.images || story.galleryImages || [];
    const photos = rawPhotos.map((image) => typeof image === 'string'
        ? { imageUrl: image, alt: story.title || story.headline || '' }
        : { imageUrl: getImageUrl(image), alt: image.alt || image.title || story.title || story.headline || '', caption: image.caption || image.description || '' })
        .filter((image) => image.imageUrl);
    const hero = story.featuredImage || story.imageUrl || getImageUrl(photos[0]);
    if (hero && !photos.some((image) => image.imageUrl === hero)) photos.unshift({ imageUrl: hero, alt: story.title || story.headline || '', caption: story.imageCaption || '' });

    const headline = story.headline || story.title || 'फोटो गैलरी';
    const related = photoData.filter((item) => item !== story).slice(0, 4);
    const articles = story.inlineArticles?.length ? story.inlineArticles : (story.bodyParagraphs || []).map((text) => ({ text }));
    const galleryFlow = photos.slice(1).map((photo, index) => ({ type: 'photo', photo, index }));
    // Place short article cards between gallery photos, spreading them evenly through the story.
    articles.forEach((article, index) => {
        const insertion = Math.min(galleryFlow.length, Math.max(1, Math.round((index + 1) * (galleryFlow.length + 1) / (articles.length + 1))));
        galleryFlow.splice(insertion + index, 0, { type: 'article', article, index });
    });

    return <main className="photo-story-page"><div className="photo-story-container">
        <nav className="photo-story-breadcrumb" aria-label="Breadcrumb"><Link to="/">होम</Link><span>›</span><Link to="/photo">फोटो</Link><span>›</span><span>{headline}</span></nav>
        <div className="photo-story-grid">
            <article className="photo-story-main">
                <span className="photo-story-kicker">{story.category || 'फोटो गैलरी'}</span>
                <h1 className="photo-story-title">{headline}</h1>
                {(story.subHeadline || story.description) && <p className="photo-story-deck">{story.subHeadline || story.description}</p>}
                {photos.length ? <>
                    <figure className="photo-story-hero"><img src={photos[0].imageUrl} alt={photos[0].alt} fetchPriority="high" />{photos[0].caption && <figcaption>{photos[0].caption}</figcaption>}</figure>
                    <div className="photo-story-byline"><div className="photo-story-author"><span className="author-avatar">न</span><span><strong>{story.author || 'नवभारत लाइव डेस्क'}</strong><small>अपडेट : {story.publishDate || story.date || ''}</small></span></div><ShareButtons /></div>
                    <div className="photo-story-gallery" style={{ display: 'flex', flexDirection: 'column', gap: 24, width: '100%', minWidth: 0 }}>
                        {galleryFlow.map((item) => item.type === 'photo'
                            ? <figure className="photo-story-gallery-item" key={`photo-${item.index}`} style={{ display: 'block', width: '100%', maxWidth: '100%', height: 'auto', margin: 0, flex: 'none' }}><img src={item.photo.imageUrl} alt={item.photo.alt || `${headline} तस्वीर ${item.index + 2}`} loading="lazy" style={{ display: 'block', width: '100%', maxWidth: '100%', height: 'auto', maxHeight: 'none', objectFit: 'contain' }} />{item.photo.caption && <figcaption>{item.photo.caption}</figcaption>}</figure>
                            : <section className="photo-story-inline-card" key={`article-${item.index}`}><span className="inline-card-label">{item.article.label || 'यह भी जानें'}</span>{item.article.title && <h2>{item.article.title}</h2>}<p>{item.article.text || item.article.description}</p>{item.article.url && <a href={item.article.url}>पूरी खबर पढ़ें <span aria-hidden="true">→</span></a>}</section>
                        )}</div>
                </> : <p className="photo-story-empty">इस फोटो गैलरी की तस्वीरें अभी उपलब्ध नहीं हैं।</p>}
                {story.tags?.length > 0 && <div className="photo-story-tags">{story.tags.map((tag) => <Link key={tag} to={`/search?q=${encodeURIComponent(tag)}`}>#{tag}</Link>)}</div>}
            </article>

            <aside className="photo-story-sidebar" aria-label="संबंधित खबरें"><h2><span />संबंधित खबरें</h2>{related.map((item) => <Link to={`/photos/${encodeURIComponent(itemSlug(item))}`} className="photo-related-card" key={item.id || itemSlug(item)}><img src={item.imageUrl || item.featuredImage} alt={item.title || item.headline || ''} loading="lazy" /><span><small>{item.time || item.publishDate || ''}</small><strong>{item.headline || item.title}</strong></span></Link>)}</aside>
        </div>
    </div></main>;
}
