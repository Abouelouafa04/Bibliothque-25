
import React from 'react';
import HeroSection from './HeroSection';
import FeatureCardsSection from './FeatureCardsSection';
import MostBorrowedBooksSection from './MostBorrowedBooksSection';
import ReadingBenefitsSection from './ReadingBenefitsSection';
import JoinSection from './JoinSection';
import TestimonialsSection from './TestimonialsSection';

interface HomePageProps {
  onNavigate: (page: string) => void;
  onOpenAuth: (mode: 'login' | 'signup') => void;
}

const HomePage = ({ onNavigate, onOpenAuth }: HomePageProps) => {
  return (
    <>
      <HeroSection />
      <FeatureCardsSection />
      <ReadingBenefitsSection />
      <MostBorrowedBooksSection onNavigate={onNavigate} />
      <TestimonialsSection />
      <JoinSection onOpenAuth={onOpenAuth} />
    </>
  );
};

export default HomePage;
