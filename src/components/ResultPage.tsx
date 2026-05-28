'use client';

import React, { useState, useRef } from 'react';
import { Personality } from '@/data/personalities';

interface ResultPageProps {
  imageData: string;
  personality: Personality;
  onRetry: () => void;
}

const ResultPage: React.FC<ResultPageProps> = ({ imageData, personality, onRetry }) => {
  const [copied, setCopied] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);

  const handleShare = async () => {
    const text = `My pet is a ${personality.title}! Threat Level: ${personality.threatLevel} | Zombie Apocalypse: ${personality.zombieApocalypse}. ${personality.specialTrait} Discover your pet's personality at: https://petpersonality.fun`;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${personality.title} - Pet Personality Analyzer`,
          text: text,
          url: 'https://petpersonality.fun'
        });
      } catch (err) {
        console.log('Share cancelled');
      }
    } else {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownload = () => {
    if (!resultRef.current) return;
    
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = resultRef.current.getBoundingClientRect();
    const scale = 2;
    const width = rect.width;
    const imgHeight = 288;
    const finalHeight = imgHeight + 280;
    
    canvas.width = width * scale;
    canvas.height = finalHeight * scale;
    ctx.scale(scale, scale);

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, finalHeight);

    const imgElement = resultRef.current.querySelector('img');
    if (imgElement) {
      const img = imgElement as HTMLImageElement;
      
      const imgAspectRatio = img.naturalWidth / img.naturalHeight;
      const containerAspectRatio = width / imgHeight;
      
      let sourceX: number, sourceY: number, sourceWidth: number, sourceHeight: number;
      
      if (imgAspectRatio > containerAspectRatio) {
        sourceWidth = (img.naturalHeight * containerAspectRatio);
        sourceHeight = img.naturalHeight;
        sourceX = (img.naturalWidth - sourceWidth) / 2;
        sourceY = 0;
      } else {
        sourceHeight = (img.naturalWidth / containerAspectRatio);
        sourceWidth = img.naturalWidth;
        sourceX = 0;
        sourceY = (img.naturalHeight - sourceHeight) / 2;
      }
      
      ctx.drawImage(img, sourceX, sourceY, sourceWidth, sourceHeight, 0, 0, width, imgHeight);
    }

    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.beginPath();
    ctx.roundRect(16, 16, 130, 36, 18);
    ctx.fill();
    
    ctx.font = 'bold 14px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillStyle = '#1f2937';
    ctx.textAlign = 'center';
    ctx.fillText('🔮 AI Analyzed', 16 + 65, 16 + 22);

    ctx.font = '600 12px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillStyle = '#ea580c';
    ctx.textAlign = 'center';
    ctx.fillText("Your Pet's Personality", width / 2, imgHeight + 50);

    ctx.font = 'bold 24px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillStyle = '#111827';
    ctx.textAlign = 'center';
    ctx.fillText(personality.title, width / 2, imgHeight + 85);

    ctx.font = '600 14px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillStyle = '#374151';
    ctx.textAlign = 'left';
    ctx.fillText('📊 Threat Level', 24, imgHeight + 120);
    
    ctx.fillStyle = '#f3f4f6';
    ctx.beginPath();
    ctx.roundRect(24, imgHeight + 130, 150, 32, 12);
    ctx.fill();
    
    ctx.font = 'bold 16px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillStyle = '#ef4444';
    ctx.textAlign = 'center';
    ctx.fillText(personality.threatLevel, 24 + 75, imgHeight + 150);

    ctx.font = '600 14px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillStyle = '#374151';
    ctx.textAlign = 'left';
    ctx.fillText('🧟 Zombie Apocalypse', width - 180, imgHeight + 120);
    
    ctx.fillStyle = personality.zombieApocalypse === 'YES' ? '#22c55e' : personality.zombieApocalypse === 'NO' ? '#ef4444' : '#f59e0b';
    ctx.beginPath();
    ctx.roundRect(width - 176, imgHeight + 130, 150, 32, 12);
    ctx.fill();
    
    ctx.font = 'bold 14px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.fillText(personality.zombieApocalypse, width - 176 + 75, imgHeight + 150);

    ctx.font = '600 14px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillStyle = '#374151';
    ctx.textAlign = 'left';
    ctx.fillText('🎯 Special Trait', 24, imgHeight + 175);

    ctx.fillStyle = '#fef3c7';
    ctx.beginPath();
    ctx.roundRect(24, imgHeight + 185, width - 48, 40, 12);
    ctx.fill();

    ctx.font = '14px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillStyle = '#4b5563';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    
    const specialTrait = personality.specialTrait;
    const maxWidth = width - 80;
    let traitY = imgHeight + 195;
    const words = specialTrait.split(' ');
    let line = '';
    
    for (let word of words) {
      const testLine = line + (line ? ' ' : '') + word;
      const metrics = ctx.measureText(testLine);
      
      if (metrics.width > maxWidth && line) {
        ctx.fillText(line, 44, traitY);
        traitY += 20;
        line = word;
      } else {
        line = testLine;
      }
    }
    if (line) {
      ctx.fillText(line, 44, traitY);
    }

    ctx.font = '600 14px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillStyle = '#374151';
    ctx.textAlign = 'left';
    ctx.fillText('📝 Personality Summary', 24, imgHeight + 230);

    ctx.fillStyle = '#f3f4f6';
    ctx.beginPath();
    ctx.roundRect(24, imgHeight + 240, width - 48, 35, 12);
    ctx.fill();

    ctx.font = '13px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillStyle = '#4b5563';
    ctx.textAlign = 'left';
    
    const summary = personality.summary;
    let summaryY = imgHeight + 252;
    let summaryLine = '';
    
    for (let word of summary.split(' ')) {
      const testLine = summaryLine + (summaryLine ? ' ' : '') + word;
      const metrics = ctx.measureText(testLine);
      
      if (metrics.width > maxWidth && summaryLine) {
        ctx.fillText(summaryLine, 44, summaryY);
        summaryY += 18;
        summaryLine = word;
      } else {
        summaryLine = testLine;
      }
    }
    if (summaryLine) {
      ctx.fillText(summaryLine, 44, summaryY);
    }

    ctx.font = '10px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillStyle = '#9ca3af';
    ctx.textAlign = 'center';
    ctx.fillText('Generated by AI Pet Personality Analyzer', width / 2, finalHeight - 15);

    const link = document.createElement('a');
    link.download = `pet-personality-${personality.title.toLowerCase().replace(/\s+/g, '-')}.png`;
    link.href = canvas.toDataURL('image/png');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getZombieColor = () => {
    if (personality.zombieApocalypse === 'YES') return 'bg-green-500';
    if (personality.zombieApocalypse === 'NO') return 'bg-red-500';
    return 'bg-amber-500';
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white pt-4 pb-8 px-4">
      <div className="max-w-md mx-auto">
        <div 
          ref={resultRef}
          className="bg-white rounded-3xl shadow-xl overflow-hidden animate-fade-in"
        >
          <div className="relative">
            <img 
              src={imageData}
              alt="Pet photo"
              className="w-full h-72 object-cover"
            />
            <div className="absolute top-4 left-4">
                <div className="personality-badge bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full flex items-center gap-2 shadow-lg">
                  <span className="text-xl">🔮</span>
                  <span className="font-bold text-gray-800 text-sm">AI Analyzed</span>
                </div>
              </div>
          </div>

          <div className="p-6">
            <div className="text-center mb-6">
              <div className="inline-block px-4 py-1.5 bg-orange-100 text-orange-600 rounded-full text-sm font-semibold mb-3">
                Your Pet's Personality
              </div>
              <h2 className="text-2xl font-bold text-gray-900">
                {personality.title}
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="bg-gray-100 rounded-xl p-4">
                <h3 className="text-sm font-semibold text-gray-600 mb-2 flex items-center gap-2">
                  <span>📊</span>
                  <span>Threat Level</span>
                </h3>
                <p className="text-2xl font-bold text-red-500">{personality.threatLevel}</p>
              </div>
              <div className="bg-gray-100 rounded-xl p-4">
                <h3 className="text-sm font-semibold text-gray-600 mb-2 flex items-center gap-2">
                  <span>🧟</span>
                  <span>Zombie Apocalypse</span>
                </h3>
                <span className={`inline-block px-3 py-1 ${getZombieColor()} text-white text-sm font-bold rounded-full`}>
                  {personality.zombieApocalypse}
                </span>
              </div>
            </div>

            <div className="bg-amber-50 rounded-xl p-4 mb-4">
              <h3 className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                <span>🎯</span>
                <span>Special Trait</span>
              </h3>
              <p className="text-gray-600 text-sm">
                {personality.specialTrait}
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-4 mb-6">
              <h3 className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                <span>📝</span>
                <span>Personality Summary</span>
              </h3>
              <p className="text-gray-600 text-sm">
                {personality.summary}
              </p>
            </div>

            <div className="text-center text-xs text-gray-400">
              Generated by AI Pet Personality Analyzer
            </div>
          </div>
        </div>

        <div className="mt-6 space-y-3">
          <button
            onClick={handleShare}
            className="w-full py-4 bg-orange-500 text-white rounded-xl font-semibold shadow-lg shadow-orange-200 hover:shadow-xl hover:shadow-orange-300 transition-all duration-300 flex items-center justify-center gap-2"
          >
            {copied ? (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Copied!</span>
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <span>Share Result</span>
              </>
            )}
          </button>

          <div className="flex gap-3">
            <button
              onClick={handleDownload}
              className="flex-1 py-4 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-all duration-300 flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              <span>Download</span>
            </button>

            <button
              onClick={onRetry}
              className="flex-1 py-4 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-all duration-300 flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              <span>Retry</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultPage;