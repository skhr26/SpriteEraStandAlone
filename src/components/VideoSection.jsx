import { Link } from 'react-router-dom';
import { videoData } from '../data/videos';

const VIDEO_DETAIL_PATH = '/videodetail';
const VIDEO_PREVIEW_LIMIT = 8;
const PLACEHOLDER_IMAGE = '/assets/placeholder.svg';

const previewVideos = Array.isArray(videoData)
  ? videoData.slice(0, VIDEO_PREVIEW_LIMIT)
  : [];

function getVideoDetailPath(video) {
  return video.id == null
    ? VIDEO_DETAIL_PATH
    : `${VIDEO_DETAIL_PATH}/${encodeURIComponent(video.id)}`;
}

function handleImageError(event) {
  const image = event.currentTarget;
  if (image.dataset.fallbackApplied) {
    image.style.display = 'none';
    return;
  }

  image.dataset.fallbackApplied = 'true';
  image.src = PLACEHOLDER_IMAGE;
}

export default function VideoSection() {
  return (
    <section className="video-section" aria-label="वीडियो">
      <div className="center-container">
        <div className="section-header-row">
          <h2 className="section-title-bold">
            <span className="accent-bar" aria-hidden="true">|</span>
            <span>वीडियो</span>
          </h2>
          <Link to="/video" className="black-more-pill">
            और पढ़ें
          </Link>
        </div>

        <div className="video-grid-4col">
          {previewVideos.map((video, index) => {
            const title = video.title || 'वीडियो';
            const detailPath = getVideoDetailPath(video);

            return (
              <article
                key={video.id ?? video.url ?? `${title}-${index}`}
                className="video-item-card"
              >
                <Link
                  to={detailPath}
                  className="video-card-link"
                  aria-label={`${title} देखें`}
                >
                  <div className="video-thumb-wrap">
                    {video.imageUrl && (
                      <img
                        src={video.imageUrl}
                        alt={title}
                        loading="lazy"
                        decoding="async"
                        onError={handleImageError}
                      />
                    )}
                  </div>

                  <div className="video-card-body">
                    <h3 className="video-card-title">{title}</h3>
                    {video.time && <div className="video-card-time">{video.time}</div>}
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
