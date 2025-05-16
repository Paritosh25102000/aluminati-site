import React, { useState } from 'react';
import { AspectRatio } from './ui/aspect-ratio';
import AlumImageModal from './AlumImageModal';
import { Card, CardContent } from './ui/card';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';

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
      // Using the uploaded images for Kislaya
      return [
        '/lovable-uploads/9ba1664c-713a-4bec-9500-dedacdfd4cf3.png',
        '/lovable-uploads/e712e107-b0e9-4d2a-bdd3-eca8cb566f99.png',
        '/lovable-uploads/063e6ea6-53fe-46e0-91cb-4b758a770174.png'
      ];
    } else {
      // Placeholder images for other alumni
      return pdfPages.map((_, index) => `https://picsum.photos/800/600?random=${id}-${index}`);
    }
  };

  // Memoize the alumni images for better performance
  const alumImages = React.useMemo(() => getAlumImages(id), [id]);

  const handleCardClick = React.useCallback(() => {
    setIsModalOpen(true);
  }, []);

  // Generate a subtle unique gradient for each card based on the ID
  const getCardGradient = React.useMemo(() => {
    // Create a deterministic but seemingly random gradient based on ID
    const hash = id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    
    // Use the hash to determine gradient colors - keeping them subtle and on-brand
    const hue1 = (hash * 20) % 360;
    const hue2 = (hue1 + 30) % 360;
    
    return {
      overlay: `linear-gradient(135deg, hsla(${hue1}, 70%, 95%, 0.4), hsla(${hue2}, 70%, 95%, 0.2))`,
      infoSection: `linear-gradient(180deg, hsla(${hue1}, 70%, 98%, 1), hsla(${hue2}, 70%, 98%, 1))`
    };
  }, [id]);

  return (
    <>
      <Card 
        className="overflow-hidden shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer group h-full"
        onClick={handleCardClick}
        style={{ transform: 'translateZ(0)' }} // Hardware acceleration for smoother animations
      >
        <AspectRatio ratio={3/4} className="bg-white h-full">
          <div className="relative h-full flex flex-col">
            {/* Subtle gradient overlay for the entire card */}
            <div 
              className="absolute inset-0 z-0 opacity-60 transition-opacity duration-300 group-hover:opacity-80"
              style={{ background: getCardGradient.overlay }}
            />
            
            {/* College logo badge - Using Avatar component for perfect circles */}
            <div className="absolute top-4 right-4 z-10">
              <Avatar className="w-12 h-12 border-2 border-white shadow-sm">
                <AvatarImage 
                  src={collegeLogo} 
                  alt={`${college} Logo`} 
                  className="p-1"
                />
                <AvatarFallback className="bg-white text-xs">
                  {collegeShortName.substring(0, 2)}
                </AvatarFallback>
              </Avatar>
            </div>
            
            {/* Photo with optimized rendering */}
            <div className="h-[60%] overflow-hidden">
              <img 
                src={photo} 
                alt={name} 
                loading="lazy"
                className="w-full h-full object-cover transform transition-transform duration-300 will-change-transform group-hover:scale-105"
              />
            </div>
            
            {/* Info section with gradient */}
            <div 
              className="h-[40%] p-4 flex flex-col justify-between flex-grow relative z-1"
              style={{ background: getCardGradient.infoSection }}
            >
              <div>
                <h3 className="text-lg font-serif font-medium line-clamp-1">{name}</h3>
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

// Using React.memo to prevent unnecessary re-renders
export default React.memo(AlumniCard);
