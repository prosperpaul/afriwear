import HomeHero from '@/components/home/HomeHero';
import TrustBar from '@/components/home/TrustBar';
import RegionGrid from '@/components/home/RegionGrid';
import CeremonyCapsule from '@/components/home/CeremonyCapsule';
import Stories from '@/components/home/Stories';
import ArtisanSpotlight from '@/components/home/ArtisanSpotlight';
import Newsletter from '@/components/home/Newsletter';

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <TrustBar />
      <RegionGrid />
      <CeremonyCapsule />
      <Stories />
      <ArtisanSpotlight />
      <Newsletter />
    </>
  );
}
