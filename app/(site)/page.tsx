import {
  HomeBrandClose,
  HomeBusiness,
  HomeHero,
  HomeIntro,
  HomeNewsMarquee,
  HomeProjectCarousel,
  HomeValueSection,
} from "@/components/site/home";
import { corporateDefaultConfig } from "@/lib/site/configs/corporate-default";

export const metadata = {
  title: corporateDefaultConfig.brand.name,
  description: corporateDefaultConfig.brand.tagline,
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeIntro />
      <HomeBusiness />
      <HomeProjectCarousel />
      <HomeValueSection />
      <HomeNewsMarquee />
      <HomeBrandClose />
    </>
  );
}
