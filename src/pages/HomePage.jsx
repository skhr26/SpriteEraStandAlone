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
import SectionStatus from '../components/SectionStatus';
import newsApi from '../api/newsApi';
import { useApiQuery } from '../hooks/useApiQuery';

export default function HomePage() {
  const { data: homeData, loading, error, refetch } = useApiQuery(newsApi.getHomePage, []);

  if (loading || error || !homeData) {
    return (
      <div className="home-page-container">
        <SectionStatus loading={loading} error={error} onRetry={refetch} label="होम पेज" />
      </div>
    );
  }

  return (
    <div className="home-page-container">
      <LeadGrid data={homeData.lead} mahtariAd={homeData.ads?.mahtari} />
      <LatestNews stories={homeData.latest} />
      <ViralNews stories={homeData.viral} />
      <WebStories />
      <CategoryTrio columns={homeData.categoryTrio} />
      <StateNews statesData={homeData.states} />
      <DharmSection items={homeData.dharm} />
      <VideoSection />
      <VisheshSection items={homeData.vishesh} />
      <EntertainmentSection items={homeData.entertainment} />
      <CareerSection items={homeData.career} />
      <PhotoSection />
      <LifestyleSection items={homeData.lifestyle} />
      <TechnologySection items={homeData.technology} />
    </div>
  );
}
