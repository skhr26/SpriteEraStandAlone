import { useEffect, useMemo } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import WebStoryPlayer from '../components/webstories/WebStoryPlayer';
import { getWebStoryById } from '../data/webStorySlides';

const WEB_STORY_LISTING_PATH = '/ampstories/web-stories';

export default function WebStoryViewerPage() {
  const { slug, storyId: routeStoryId } = useParams();
  const currentKey = slug || routeStoryId;

  const story = useMemo(
    () => (currentKey ? getWebStoryById(currentKey) : null),
    [currentKey],
  );

  useEffect(() => {
    document.title = `${story?.title || 'वेब स्टोरीज़'} | नवभारत`;
  }, [story?.title]);

  if (!story) {
    return <Navigate to={WEB_STORY_LISTING_PATH} replace />;
  }

  return (
    <div className="web-story-viewer-page-container">
      <WebStoryPlayer storyId={currentKey} />
    </div>
  );
}

export { WebStoryViewerPage as webStoryViewerPage };
