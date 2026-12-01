import LeadGrid from '../components/LeadGrid';
import LatestNews from '../components/LatestNews';
import ViralNews from '../components/ViralNews';
import WebStories from '../components/WebStories';
import CategoryTrio from '../components/CategoryTrio';
import StateNews from '../components/StateNews';
import DharmSection from '../components/DharmSection';
import VideoSection from '../components/VideoSection';
import VisheshSection from '../components/VisheshSection';
import EntertainmentSection from '../components/EntertainmentSection';
import CareerSection from '../components/CareerSection';
import PhotoSection from '../components/PhotoSection';
import LifestyleSection from '../components/LifestyleSection';
import TechnologySection from '../components/TechnologySection';
import { api } from '../services/api';
import { useApi } from '../hooks/useApi';

const HOMEPAGE_API_CATEGORIES = [
  'lead',
  'latest',
  'viral',
  'category-trio',
  'states',
  'dharm',
  'vishesh',
  'entertainment',
  'career',
  'lifestyle',
  'technology',
  'ads',
];

export default function HomePage() {
  const { data: content } = useApi(
    (signal) => api.getContentByCategories(HOMEPAGE_API_CATEGORIES, signal),
    null,
    []
  );

  return (
    <div className="home-page-container">
      <LeadGrid data={content?.lead ?? null} mahtariAd={content?.ads?.mahtari ?? null} />
      <LatestNews data={content?.latest ?? null} />
      <ViralNews data={content?.viral ?? null} />
      <WebStories />
      <CategoryTrio data={content?.['category-trio'] ?? null} />
      <StateNews data={content?.states ?? null} />
      <DharmSection data={content?.dharm ?? null} />
      <VideoSection />
      <VisheshSection data={content?.vishesh ?? null} />
      <EntertainmentSection data={content?.entertainment ?? null} />
      <CareerSection data={content?.career ?? null} />
      <PhotoSection />
      <LifestyleSection data={content?.lifestyle ?? null} />
      <TechnologySection data={content?.technology ?? null} />
    </div>
  );
}
