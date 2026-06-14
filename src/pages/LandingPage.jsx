import React from 'react';
import { Hero } from './LandingPage/Hero';
import { Categories } from './LandingPage/Categories';
import { WhyUs } from './LandingPage/WhyUs';
import { FeaturedGifts } from './LandingPage/FeaturedGifts';
import { HowItWorks } from './LandingPage/HowItWorks';
import { Testimonials } from './LandingPage/Testimonials';
import { FollowStory } from './LandingPage/FollowStory';
import { CTA } from './LandingPage/CTA';

export function LandingPage() {
  return (
    <>
      <Hero />
      <Categories />
      <WhyUs />
      <FeaturedGifts />
      <HowItWorks />
      <Testimonials />
      <FollowStory />
      <CTA /> 
    </>
  );
}
