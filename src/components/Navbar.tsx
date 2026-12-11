
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import RecommendAlumModal from './RecommendAlumModal';

const Navbar: React.FC = () => {
  const [isRecommendModalOpen, setIsRecommendModalOpen] = useState(false);

  return (
    <>
      <nav className="py-2 md:py-3 px-8 bg-black text-white">
        <div className="container-custom flex justify-between items-center">
          <Link to="/" className="flex items-center">
            <img 
              src={`${import.meta.env.BASE_URL}lovable-uploads/f542118f-790b-4c24-bf79-c5ae84bc7833.png`} 
              alt="Aluminati Logo" 
              className="h-12 md:h-14 lg:h-16 w-auto object-contain"
            />
          </Link>
          
          <div className="flex space-x-10">
            <Link to="/" className="text-sm uppercase tracking-wider hover:text-gray-300 transition-colors">Explore</Link>
            <Link to="/about" className="text-sm uppercase tracking-wider hover:text-gray-300 transition-colors">Vision</Link>
          </div>
          
          <button 
            onClick={() => setIsRecommendModalOpen(true)}
            className="border border-white px-5 py-2 text-xs uppercase tracking-wider transition-all duration-300 hover:bg-white hover:text-black"
          >
            Recommend an Alum
          </button>
        </div>
      </nav>

      <RecommendAlumModal 
        isOpen={isRecommendModalOpen}
        onClose={() => setIsRecommendModalOpen(false)}
      />
    </>
  );
};

export default Navbar;
