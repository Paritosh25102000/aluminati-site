
import React, { useState } from 'react';
import { AspectRatio } from './ui/aspect-ratio';
import AlumImageModal from './AlumImageModal';
import { Card, CardContent } from './ui/card';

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
  const [isModalOpen, setIsModalOpen] = useState(false);

  // For testing, we'll use the 3 provided images for Akansha
  // In a real application, these would be provided by the parent component
  const alumImages = id === 'iimb-1' 
    ? [
        '/lovable-uploads/969a824c-fb60-4498-9393-beb78f181d77.png',
        '/lovable-uploads/a7613b92-49dc-4746-a16a-dcad5692b787.png',
        '/lovable-uploads/829d5e66-5ccd-4a9a-8637-1dbdb604e7f1.png'
      ] 
    : pdfPages.map((_, index) => `https://picsum.photos/800/600?random=${id}-${index}`); // Placeholder images for other alumni

  const handleCardClick = () => {
    setIsModalOpen(true);
  };

  return (
    <>
      <Card 
        className="overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer group"
        onClick={handleCardClick}
      >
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
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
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
      </Card>

      <AlumImageModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        images={alumImages}
        name={name}
      />
    </>
  );
};

export default AlumniCard;
