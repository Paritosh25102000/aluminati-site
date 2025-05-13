
import React from 'react';
import Navbar from '../components/Navbar';
import CollegeGrid from '../components/CollegeGrid';

const Index: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <div className="container-custom flex-grow">
        <div className="py-24 md:py-32 max-w-4xl">
          <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-serif leading-tight fade-in">
            Uncover the Aluminati.
          </h1>
          <p className="text-xl md:text-2xl mt-8 max-w-2xl text-gray-700 fade-in" style={{animationDelay: '0.2s'}}>
            Choose your college. Discover the legends.
          </p>
        </div>
        
        <div className="border-t border-gray-200 py-12">
          <h2 className="text-xl font-serif mb-12">Select a college to explore</h2>
          <CollegeGrid />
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

export default Index;
