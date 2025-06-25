
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import RecommendAlumModal from './RecommendAlumModal';

const Navbar: React.FC = () => {
  const [isRecommendModalOpen, setIsRecommendModalOpen] = useState(false);

  return (
    <>
      <nav className="py-6 px-8 border-b border-gray-200">
        <div className="container-custom flex justify-between items-center">
          <Link to="/" className="font-serif text-2xl tracking-tight font-medium">
            Aluminati
          </Link>
          
          <div className="flex space-x-10">
            <Link to="/" className="text-sm uppercase tracking-wider">Home</Link>
            <Link to="/about" className="text-sm uppercase tracking-wider">About</Link>
            <Link to="/colleges" className="text-sm uppercase tracking-wider">Colleges</Link>
          </div>
          
          <button 
            onClick={() => setIsRecommendModalOpen(true)}
            className="border border-black px-5 py-2 text-xs uppercase tracking-wider transition-all duration-300 hover:bg-black hover:text-white"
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
