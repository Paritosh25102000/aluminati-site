
import React from 'react';
import Navbar from '../components/Navbar';

const About: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col dynamic-gradient-bg">
      <Navbar />
      
      <div className="container-custom flex-grow">
        <div className="py-24 md:py-32 max-w-4xl">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif leading-tight fade-in mb-16">
            About Aluminati
          </h1>
          
          <div className="prose prose-lg max-w-none">
            <p className="text-xl md:text-2xl mb-6 fade-in" style={{animationDelay: '0.2s'}}>
              It's simple.
            </p>
            
            <p className="text-xl md:text-2xl mb-6 fade-in" style={{animationDelay: '0.4s'}}>
              Most students step into college not knowing what's coming.
            </p>
            
            <p className="text-xl md:text-2xl mb-6 fade-in" style={{animationDelay: '0.6s'}}>
              The internet is noisy. Replete with rehearsed lines and lofty promises, all written to sell well, which hardly help you sail through. Seniors may be keen to help out, but life gets in the way. Advice is invariably rushed. Half-finished. Half-true.
            </p>
            
            <p className="text-xl md:text-2xl mb-6 fade-in" style={{animationDelay: '0.8s'}}>
              I've seen it, lived it, watched others fall into the same trap. You figure out what matters only after it's too late to make a choice.
            </p>
            
            <p className="text-xl md:text-2xl mb-6 fade-in" style={{animationDelay: '1.0s'}}>
              So we built Aluminati. A place where people who've been there tell it straight. No fluff. No sugarcoating. Real stories. Honest answers. The kind that help you decide if a college feels like home (or doesn't).
            </p>
            
            <p className="text-xl md:text-2xl fade-in" style={{animationDelay: '1.2s'}}>
              Aluminati won't sell you a dream. It'll show you what's real, and why and how you can still make the most of it rather than make a meal out of it.
            </p>
          </div>
        </div>
      </div>
      
      <footer className="border-t border-gray-200 py-8">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-gray-500">© 2025 Aluminati. All rights reserved.</p>
            <div className="mt-4 md:mt-0">
              <button className="text-sm text-gray-500 hover:text-black transition-colors">
                Privacy Policy
              </button>
              <span className="mx-2 text-gray-300">|</span>
              <button className="text-sm text-gray-500 hover:text-black transition-colors">
                Terms of Service
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default About;
