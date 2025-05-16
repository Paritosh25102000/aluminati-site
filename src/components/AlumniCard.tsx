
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

  // Map specific alumni to their images
  const getAlumImages = (id: string) => {
    if (id === 'iimb-1') {
      return [
        '/lovable-uploads/969a824c-fb60-4498-9393-beb78f181d77.png',
        '/lovable-uploads/a7613b92-49dc-4746-a16a-dcad5692b787.png',
        '/lovable-uploads/829d5e66-5ccd-4a9a-8637-1dbdb604e7f1.png'
      ];
    } else if (id === 'iimv-1') {
      return [
        '/lovable-uploads/c54040a0-0158-49ff-b6f5-fb44a55c086d.png',
        '/lovable-uploads/961a3fbb-61f6-40f1-b4dc-6e377a279714.png',
        '/lovable-uploads/e1632172-fa6e-4ced-bad6-869fc5f09bb6.png'
      ];
    } else if (id === 'iiml-1') {
      return [
        '/lovable-uploads/56a9a73a-5953-48e9-af98-431c305497cc.png',
        '/lovable-uploads/36fa225d-a77c-4dd9-91c5-17efa01a558d.png',
        '/lovable-uploads/64fd8b28-e2d0-419f-adb2-c59d4f8b6b94.png'
      ];
    } else if (id === 'iima-1') {
      // For Kislaya, we'll use placeholder images
      return [
        '/lovable-uploads/cff2b7b9-8029-4cb6-9e06-d2abe12e4fa8.png',
        'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
        'https://images.unsplash.com/photo-1551836022-d5d88e9218df?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1074&q=80'
      ];
    } else {
      // Placeholder images for other alumni
      return pdfPages.map((_, index) => `https://picsum.photos/800/600?random=${id}-${index}`);
    }
  };

  const alumImages = getAlumImages(id);

  const handleCardClick = () => {
    setIsModalOpen(true);
  };

  return (
    <>
      <Card 
        className="overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer group h-full"
        onClick={handleCardClick}
      >
        <AspectRatio ratio={3/4} className="bg-white h-full">
          <div className="relative h-full flex flex-col">
            {/* College logo badge */}
            <div className="absolute top-4 right-4 z-10 w-12 h-12 bg-white rounded-full p-1 shadow-sm flex items-center justify-center">
              <img 
                src={collegeLogo} 
                alt={`${college} Logo`} 
                className="max-w-full max-h-full object-contain"
              />
            </div>
            
            {/* Photo */}
            <div className="h-[60%] overflow-hidden">
              <img 
                src={photo} 
                alt={name} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            
            {/* Info */}
            <div className="h-[40%] p-4 flex flex-col justify-between flex-grow">
              <div>
                <h3 className="text-lg font-serif line-clamp-1">{name}</h3>
                <p className="text-sm text-gray-500 mt-1">{collegeShortName}</p>
              </div>
              <p className="text-sm font-medium line-clamp-2 mt-1">{role}</p>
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
