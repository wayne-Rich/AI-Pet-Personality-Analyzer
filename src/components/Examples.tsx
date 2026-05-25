import React from 'react';
import { personalities } from '@/data/personalities';

const Examples: React.FC = () => {
  const featuredPersonalities = personalities.slice(0, 4);

  return (
    <section id="examples" className="py-20 px-4 bg-gray-50">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">See What Your Pet Could Be</h2>
          <p className="text-gray-600">Every analysis is unique and hilarious</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredPersonalities.map((personality, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <div className="text-4xl mb-4">{personality.emoji}</div>
              <h3 className="font-bold text-lg text-gray-900 mb-2">{personality.title}</h3>
              <p className="text-gray-500 text-sm line-clamp-2">{personality.summary}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-500 mb-4">100+ hilarious personalities to discover</p>
          <a 
            href="#upload"
            className="inline-flex items-center gap-2 text-orange-500 font-medium hover:text-orange-600 transition-colors"
          >
            <span>Find your pet&apos;s personality</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Examples;
