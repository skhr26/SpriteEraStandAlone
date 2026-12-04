import { Link, useParams } from 'react-router-dom';
import {
    FaFacebookF,
    FaLinkedinIn,
    FaRegCalendarAlt,
    FaRegClock,
    FaRegCopy,
    FaTelegramPlane,
    FaWhatsapp,
} from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { IoMdArrowForward } from 'react-icons/io';
import { MdSportsCricket } from 'react-icons/md';
import { videoData } from '../data/videos';
import { useState } from 'react';
import SectionStatus from '../components/SectionStatus';
import newsApi from '../api/newsApi';
import { useApiQuery } from '../hooks/useApiQuery';

function ShareButtons({ className = '' }) {
    const copyLink = () => {
        navigator.clipboard?.writeText(window.location.href);
    };
    const url = encodeURIComponent(window.location.href);

    return (
        <div className={`article-share-row ${className}`.trim()} aria-label="इस खबर को शेयर करें">
            <a className="share-btn share-whatsapp" title="WhatsApp" target="_blank" rel="noopener noreferrer"
                href={`https://wa.me/?text=${url}`}><FaWhatsapp size={16} /></a>
            <a className="share-btn share-twitter" title="X" target="_blank" rel="noopener noreferrer"
                href={`https://twitter.com/intent/tweet?url=${url}`}><FaXTwitter size={14} /></a>
            <a className="share-btn share-fb" title="Facebook" target="_blank" rel="noopener noreferrer"
                href={`https://www.facebook.com/sharer/sharer.php?u=${url}`}><FaFacebookF size={14} /></a>
            <a className="share-btn share-linkedin" title="LinkedIn" target="_blank" rel="noopener noreferrer"
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${url}`}><FaLinkedinIn size={14} /></a>
            <a className="share-btn share-telegram" title="Telegram" target="_blank" rel="noopener noreferrer"
                href={`https://t.me/share/url?url=${url}`}><FaTelegramPlane size={14} /></a>
            <button type="button" className="share-btn share-copy" title="लिंक कॉपी करें" onClick={copyLink}>
                <FaRegCopy size={14} />
            </button>
        </div>
    );
}
const CRICKET_YOUTUBE_ID = 'yctcdA7mLiw';
const CRICKET_THUMBNAIL_URL = '/assets/Cricket-thumbnail.jpg';

export default function Videodetail() {
    const { id } = useParams();
    const [isPlaying, setIsPlaying] = useState(false);

    const { data: articleResponse, loading: articleLoading, error: articleError, refetch: refetchArticle } = useApiQuery(
        (opts) => newsApi.getArticlePage({ slug: id || 'live', type: 'cricket' }, opts),
        [id]
    );
    const { data: viralResponse } = useApiQuery(
        (opts) => (id && String(id).startsWith('viral') ? newsApi.getContentCategory('viral', opts) : Promise.resolve([])),
        [id]
    );

    const baseArticle = articleResponse?.article;
    const relatedArticles = articleResponse?.relatedArticles || [];
    const viralStories = Array.isArray(viralResponse) ? viralResponse : [];

    // Look up either from backend viralStories or static videoData
    const viralItem = id ? viralStories.find((s) => String(s.id) === String(id)) : null;
    const videoItem = id ? videoData.find((v) => String(v.id) === String(id) || String(v.slug) === String(id)) : null;
    const story = viralItem || videoItem;

    if (articleLoading || articleError || !baseArticle) {
        return (
            <div className="article-page-wrapper">
                <div className="center-container">
                    <SectionStatus loading={articleLoading} error={articleError} onRetry={refetchArticle} label="वीडियो समाचार" />
                </div>
            </div>
        );
    }

    const article = story
        ? {
            ...baseArticle,
            headline: story.headline || story.title || baseArticle.headline,
            subHeadline: story.subHeadline || '',
            author: story.author || baseArticle.author,
            publishDate: story.date || story.time || baseArticle.publishDate,
            publishTime: story.time || baseArticle.publishTime,
            featuredImage: story.imageUrl || baseArticle.featuredImage,
            featuredVideo: story.videoUrl || story.video || baseArticle.featuredVideo,
            imageCaption: story.headline || story.title,
        }
        : baseArticle;

    const isViral = Boolean(story);
    const categoryLabel = isViral ? (story.section || (videoItem ? 'वीडियो' : 'वायरल')) : 'क्रिकेट';
    const categoryLink = isViral ? (videoItem ? '/videos' : '/viral') : '/sports/cricket';
    const trendingItems = article.trendingList || article.trending || [];

    return (
        <div className="article-page-wrapper">
            <div className="center-container">
                <nav className="article-breadcrumb" aria-label="Breadcrumb">
                    <Link to="/">होम</Link>
                    <span className="breadcrumb-sep">›</span>
                    {!isViral && (
                        <>
                            <Link to="/sports">खेल</Link>
                            <span className="breadcrumb-sep">›</span>
                        </>
                    )}
                    <Link to={categoryLink}>{categoryLabel}</Link>
                </nav>

                <div className="article-layout-grid">
                    <article className="article-main-col">
                        <div className="article-category-tag">
                            <MdSportsCricket size={16} />
                            <span>{categoryLabel}</span>
                        </div>

                        <h1 className="article-headline">{article.headline}</h1>
                        {article.subHeadline && (
                            <p className="article-subheadline">{article.subHeadline}</p>
                        )}

                        <div className="article-meta-row">
                            <div className="article-author-info">
                                <span className="article-author-name">{article.author}</span>
                                <span className="article-meta-sep">|</span>
                                <span className="article-date"><FaRegCalendarAlt size={12} />{article.publishDate}</span>
                                <span className="article-meta-sep">|</span>
                                <span className="article-time"><FaRegClock size={12} />{article.publishTime}</span>
                            </div>
                        </div>

                        <ShareButtons />

                        {/* Live score sirf cricket article ke liye */}
                        {!isViral && article.matchInfo && (
                            <section className="live-score-widget" aria-label="लाइव स्कोर">
                                <div className="score-widget-header">
                                    <div className="live-badge-pulse"><span className="live-dot" /><span>LIVE</span></div>
                                    <span className="match-format">{article.matchInfo.format}</span>
                                </div>
                                <div className="score-widget-title">{article.matchInfo.tournament}</div>
                                <div className="score-widget-venue">{article.matchInfo.venue}</div>

                                <div className="score-teams-row">
                                    <div className="score-team">
                                        <div className="team-flag-wrap"><img src={article.matchInfo.team1.flag} alt={article.matchInfo.team1.name} /></div>
                                        <div className="team-info">
                                            <span className="team-name">{article.matchInfo.team1.name}</span>
                                            <span className="team-score">{article.matchInfo.team1.score}</span>
                                            <span className="team-overs">({article.matchInfo.team1.overs} ओवर)</span>
                                        </div>
                                    </div>
                                    <div className="score-vs">VS</div>
                                    <div className="score-team">
                                        <div className="team-flag-wrap"><img src={article.matchInfo.team2.flag} alt={article.matchInfo.team2.name} /></div>
                                        <div className="team-info">
                                            <span className="team-name">{article.matchInfo.team2.name}</span>
                                            <span className="team-score">{article.matchInfo.team2.score}</span>
                                            <span className="team-overs">({article.matchInfo.team2.overs} ओवर)</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="score-match-status">{article.matchInfo.status}</div>
                                <div className="score-toss-info"><strong>टॉस:</strong> {article.matchInfo.toss}</div>
                            </section>
                        )}

                        <figure className="article-featured-img-wrap">
                            <div
                                style={{
                                    position: 'relative',
                                    width: '100%',
                                    aspectRatio: '16 / 9',
                                    background: '#000',
                                    borderRadius: '8px',
                                    overflow: 'hidden',
                                }}
                            >
                                {isPlaying ? (
                                    <iframe
                                        src={`https://www.youtube.com/embed/${CRICKET_YOUTUBE_ID}?autoplay=1&rel=0`}
                                        title={article.headline}
                                        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 }}
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                                        allowFullScreen
                                    />
                                ) : (
                                    <button
                                        type="button"
                                        onClick={() => setIsPlaying(true)}
                                        aria-label="वीडियो चलाएं"
                                        style={{
                                            position: 'absolute',
                                            inset: 0,
                                            width: '100%',
                                            height: '100%',
                                            padding: 0,
                                            border: 0,
                                            cursor: 'pointer',
                                            background: 'none',
                                        }}
                                    >
                                        <img
                                            src={article.featuredImage || CRICKET_THUMBNAIL_URL}
                                            alt={article.headline}
                                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                            onError={(e) => {
                                                e.currentTarget.src = `https://img.youtube.com/vi/${CRICKET_YOUTUBE_ID}/hqdefault.jpg`;
                                            }}
                                        />
                                        <span
                                            aria-hidden="true"
                                            style={{
                                                position: 'absolute',
                                                top: '50%',
                                                left: '50%',
                                                transform: 'translate(-50%, -50%)',
                                                width: 68,
                                                height: 68,
                                                borderRadius: '50%',
                                                background: 'rgba(220, 0, 0, 0.9)',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                boxShadow: '0 4px 16px rgba(0,0,0,0.4)',
                                                transition: 'transform 0.15s ease',
                                            }}
                                        >
                                            <svg
                                                width="28"
                                                height="28"
                                                viewBox="0 0 24 24"
                                                fill="#ffffff"
                                                style={{ marginLeft: 3 }}
                                            >
                                                <path d="M8 5v14l11-7z" />
                                            </svg>
                                        </span>
                                    </button>
                                )}
                            </div>
                            <figcaption className="img-caption">{article.imageCaption}</figcaption>
                        </figure>

                        <div className="article-body-content">
                            {(article.bodyParagraphs || []).map((paragraph, index) => (
                                <p key={index}>{paragraph}</p>
                            ))}

                            {!isViral && article.playingXI && (
                                <section className="playing-xi-section">
                                    <h2 className="playing-xi-title">दोनों टीमों की प्लेइंग-11</h2>
                                    <div className="playing-xi-grid">
                                        <div className="playing-xi-team">
                                            <h3 className="xi-team-name">
                                                <img src={article.matchInfo?.team1?.flag} alt="" className="xi-flag" />
                                                {article.matchInfo?.team1?.name}
                                            </h3>
                                            <ol className="xi-players-list">
                                                {(article.playingXI.team1 || []).map((player, idx) => (
                                                    <li key={idx}>{player}</li>
                                                ))}
                                            </ol>
                                        </div>
                                        <div className="playing-xi-team">
                                            <h3 className="xi-team-name">
                                                <img src={article.matchInfo?.team2?.flag} alt="" className="xi-flag" />
                                                {article.matchInfo?.team2?.name}
                                            </h3>
                                            <ol className="xi-players-list">
                                                {(article.playingXI.team2 || []).map((player, idx) => (
                                                    <li key={idx}>{player}</li>
                                                ))}
                                            </ol>
                                        </div>
                                    </div>
                                </section>
                            )}

                            {article.conclusion && <p className="article-conclusion">{article.conclusion}</p>}
                        </div>

                        <ShareButtons className="bottom-share-bar" />
                    </article>

                    <aside className="article-sidebar-col">
                        <div className="sticky-sidebar-inner">
                            <section className="sidebar-related-section">
                                <h2 className="sidebar-section-title"><span className="accent-bar">|</span><span>संबंधित खबरें</span></h2>
                                {relatedArticles.map((item) => (
                                    <Link key={item.id} to={item.url} className="sidebar-related-card">
                                        <div className="sidebar-related-thumb"><img src={item.imageUrl} alt={item.headline || item.title} loading="lazy" /></div>
                                        <div className="sidebar-related-body"><h3 className="sidebar-related-title">{item.headline || item.title}</h3><span className="sidebar-related-time">{item.time}</span></div>
                                    </Link>
                                ))}
                            </section>

                            <section className="sidebar-trending-section">
                                <h2 className="sidebar-section-title"><span className="accent-bar">|</span><span>ट्रेंडिंग</span></h2>
                                {trendingItems.map((item, index) => (
                                    <Link key={item} to="/taazakhabar" className="sidebar-trending-item">
                                        <span className="trending-number">{index + 1}</span><span className="trending-text">{item}</span><IoMdArrowForward size={14} className="trending-arrow" />
                                    </Link>
                                ))}
                            </section>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
}
