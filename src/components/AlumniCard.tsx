
import React, { useState } from 'react';
import CarouselViewer from './CarouselViewer';
import { ChevronRight } from 'lucide-react';

interface AlumniCardProps {
  id: string;
  name: string;
  photo: string;
  college: string;
  role: string;
  pdfPages: string[];
}

const AlumniCard: React.FC<AlumniCardProps> = ({ id, name, photo, college, role, pdfPages }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleCardFlip = () => {
    setIsFlipped(!isFlipped);
  };

  return (
    <div 
      className={`flip-card relative w-full aspect-[3/4] cursor-pointer ${isFlipped ? 'flipped' : ''}`}
      onClick={handleCardFlip}
    >
      <div className="flip-card-inner">
        {/* Front of card */}
        <div className="flip-card-front border border-gray-200 p-4 flex flex-col">
          <div className="relative w-full h-3/5 mb-4 overflow-hidden bg-gray-100 group">
            <img 
              src={photo} 
              alt={name} 
              className="w-full h-full object-cover grayscale hover:grayscale-[85%] transition-all duration-300"
            />
            <div className="absolute bottom-0 right-0 p-2 bg-black bg-opacity-50 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <ChevronRight size={16} /> Flip
            </div>
          </div>
          <h3 className="text-xl font-serif mt-auto">{name}</h3>
          <p className="text-sm text-gray-500 mt-1">{college} – {role}</p>
        </div>
        
        {/* Back of card (PDF viewer) */}
        <div className="flip-card-back border border-gray-200 p-0 overflow-hidden">
          <CarouselViewer pages={pdfPages} />
          <button 
            className="absolute top-4 right-4 z-10 p-2 bg-white border border-gray-200 text-xs"
            onClick={(e) => {
              e.stopPropagation();
              setIsFlipped(false);
            }}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default AlumniCard;
