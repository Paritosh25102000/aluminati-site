
import React, { useState } from 'react';
import CarouselViewer from './CarouselViewer';
import { AspectRatio } from './ui/aspect-ratio';

interface AlumniCardProps {
  id: string;
  name: string;
  photo: string;
  college: string;
  collegeLogo: string;
  collegeShortName: string;
  role: string;
  pdfPages: string[];
}

const AlumniCard: React.FC<AlumniCardProps> = ({ 
  id, 
  name, 
  photo, 
  college, 
  collegeLogo,
  collegeShortName, 
  role, 
  pdfPages 
}) => {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleCardFlip = () => {
    setIsFlipped(!isFlipped);
  };

  return (
    <div 
      className={`flip-card relative w-full cursor-pointer ${isFlipped ? 'flipped' : ''}`}
      onClick={handleCardFlip}
    >
      <div className="flip-card-inner">
        {/* Front of card */}
        <div className="flip-card-front rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300">
          <AspectRatio ratio={3/4} className="bg-white">
            <div className="relative h-full">
              {/* College logo badge */}
              <div className="absolute top-4 right-4 z-10 w-12 h-12 bg-white rounded-full p-1 shadow-sm flex items-center justify-center">
                <img 
                  src={collegeLogo} 
                  alt={`${college} Logo`} 
                  className="max-w-full max-h-full object-contain"
                />
              </div>
              
              {/* Photo */}
              <div className="h-[65%] overflow-hidden">
                <img 
                  src={photo} 
                  alt={name} 
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Info */}
              <div className="h-[35%] p-4 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-serif">{name}</h3>
                  <p className="text-sm text-gray-500 mt-1">{collegeShortName}</p>
                </div>
                <p className="text-sm font-medium">{role}</p>
              </div>
            </div>
          </AspectRatio>
        </div>
        
        {/* Back of card (PDF viewer) */}
        <div className="flip-card-back rounded-lg overflow-hidden shadow-md">
          <CarouselViewer pages={pdfPages} />
        </div>
      </div>
    </div>
  );
};

export default AlumniCard;
