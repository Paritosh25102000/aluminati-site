
import React, { useEffect } from 'react';
import Navbar from '../components/Navbar';
import AlumniGrid from '../components/AlumniGrid';

const Index: React.FC = () => {
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const height = document.body.scrollHeight - window.innerHeight;
      const scrollPercentage = Math.min((scrollTop / height) * 100, 100);
      
      document.documentElement.style.setProperty('--scroll-percentage', `${scrollPercentage}%`);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initialize on load
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Alumni grid section - removed hero section gap */}
      <div className="bg-white flex-grow">
        <div className="container-custom">
          <div className="py-8 md:py-12">
            <h2 className="text-xl font-serif mb-8 md:mb-12">Alum in Focus Series</h2>
            <AlumniGrid />
          </div>
        </div>
      </div>
      
      <footer className="border-t border-gray-200 py-8 bg-white">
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
