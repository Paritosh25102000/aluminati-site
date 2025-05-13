
import React, { useEffect, useRef } from 'react';
import Navbar from '../components/Navbar';
import CollegeGrid from '../components/CollegeGrid';
import CursorEffect from '../components/CursorEffect';

const Index: React.FC = () => {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subheadingRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (headingRef.current && subheadingRef.current) {
        const { clientX, clientY } = e;
        const moveX = clientX - window.innerWidth / 2;
        const moveY = clientY - window.innerHeight / 2;
        const offsetFactor = 0.01;
        
        headingRef.current.style.transform = `translate(${moveX * offsetFactor}px, ${moveY * offsetFactor}px)`;
        subheadingRef.current.style.transform = `translate(${moveX * offsetFactor * 1.5}px, ${moveY * offsetFactor * 1.5}px)`;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <CursorEffect />
      <Navbar />
      
      <div className="container-custom flex-grow">
        <div className="py-24 md:py-32 max-w-4xl relative overflow-hidden">
          <h1 
            ref={headingRef}
            className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-serif leading-tight fade-in transition-transform duration-300"
          >
            Uncover the Aluminati.
          </h1>
          <p 
            ref={subheadingRef}
            className="text-xl md:text-2xl mt-8 max-w-2xl text-gray-700 fade-in transition-transform duration-300" 
            style={{animationDelay: '0.2s'}}
          >
            Choose your college. Discover the legends.
          </p>
          
          <div className="absolute -z-10 w-96 h-96 bg-gray-100 rounded-full blur-3xl opacity-20 -top-48 -right-48"></div>
        </div>
        
        <div className="border-t border-gray-200 py-12 relative">
          <h2 className="text-xl font-serif mb-12 flex items-center">
            <span className="inline-block w-8 h-[1px] bg-black mr-4"></span>
            Select a college to explore
          </h2>
          <CollegeGrid />
        </div>
      </div>
      
      <footer className="border-t border-gray-200 py-8 mt-12">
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
