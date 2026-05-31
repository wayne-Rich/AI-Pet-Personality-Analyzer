import React, { useState, useEffect } from 'react';

const Examples: React.FC = () => {
  const images = [
    { src: '/img/dog-Demonstration.png', alt: 'Dog Analysis' },
    { src: '/img/cat-Demonstration.png', alt: 'Cat Analysis' },
    { src: '/img/Turtle-Demonstration.png', alt: 'Turtle Analysis' },
  ];

  const [aspectRatio, setAspectRatio] = useState('4/3');

  useEffect(() => {
    const firstImage = new Image();
    firstImage.onload = () => {
      const ratio = `${firstImage.width}/${firstImage.height}`;
      setAspectRatio(ratio);
    };
    firstImage.src = images[0].src;
  }, []);

  return (
    <section id="examples" className="py-20 px-4 bg-gray-50">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">See What Your Pet Could Be</h2>
          <p className="text-gray-600">Every analysis is unique and hilarious</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((image, index) => (
            <div 
              key={index}
              className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1"
            >
              <div className={`relative aspect-[${aspectRatio}] overflow-hidden rounded-lg`}>
                <img 
                  src={image.src} 
                  alt={image.alt}
                  className="w-full h-full object-cover"
                />
              </div>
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
