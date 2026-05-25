'use client';

import React, { useState } from 'react';
import Hero from '@/components/Hero';
import UploadSection from '@/components/UploadSection';
import Examples from '@/components/Examples';
import FAQ from '@/components/FAQ';
import Footer from '@/components/Footer';
import ResultPage from '@/components/ResultPage';
import { getRandomPersonality, Personality } from '@/data/personalities';

const HomePage: React.FC = () => {
  const [result, setResult] = useState<{ imageData: string; personality: Personality } | null>(null);

  const handleAnalyze = (imageData: string) => {
    const personality = getRandomPersonality();
    setResult({ imageData, personality });
  };

  const handleRetry = () => {
    setResult(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (result) {
    return (
      <ResultPage 
        imageData={result.imageData} 
        personality={result.personality} 
        onRetry={handleRetry}
      />
    );
  }

  return (
    <div className="min-h-screen">
      <Hero />
      <UploadSection onAnalyze={handleAnalyze} />
      <Examples />
      <FAQ />
      <Footer />
    </div>
  );
};

export default HomePage;
