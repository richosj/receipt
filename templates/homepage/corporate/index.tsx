"use client";

import {
  HomeBrandClose,
  HomeBusiness,
  HomeHero,
  HomeIntro,
  HomeNewsMarquee,
  HomeProjectCarousel,
  HomeValueSection,
} from "@/components/site/home";

export function CorporateHomePreview() {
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
