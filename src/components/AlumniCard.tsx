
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
      return [
        '/lovable-uploads/9ba1664c-713a-4bec-9500-dedacdfd4cf3.png',
        '/lovable-uploads/e712e107-b0e9-4d2a-bdd3-eca8cb566f99.png',
        '/lovable-uploads/063e6ea6-53fe-46e0-91cb-4b758a770174.png'
      ];
    } else if (id === 'mit-wpu-1') {
      return [
        '/lovable-uploads/00eaba2b-9e58-4b1e-96a7-3cc64f8d07e0.png',
        '/lovable-uploads/f65c1c20-57aa-4ab5-8a22-b75693421a21.png',
        '/lovable-uploads/de1a6c37-47fd-4471-aee7-885c65336161.png'
      ];
    } else if (id === 'iit-madras-1') {
      return [
        '/lovable-uploads/0f971500-1162-4139-8b94-4fcd5dd51c9a.png',
        '/lovable-uploads/2b9662f4-0560-4785-aeca-47712502cfbc.png',
        '/lovable-uploads/01724f12-054e-4db5-854b-be3bfd6eb885.png'
      ];
    } else if (id === 'iimk-1') {
      return [
        '/lovable-uploads/ce324cd5-6f1b-48b5-a810-af990c4cebdb.png',
        '/lovable-uploads/6b3934f1-8259-45ea-8625-acf157655a23.png',
        '/lovable-uploads/50a00813-1ed5-43a7-8d09-997f1b31dbf4.png'
      ];
    } else if (id === 'nmims-1') {
      return [
        '/lovable-uploads/17281b13-8b01-4b19-b8a4-e7a647205fb9.png',
        '/lovable-uploads/e117374f-50eb-47cb-89bd-6d722aa7f84c.png',
        '/lovable-uploads/c993a1f9-3284-44f3-b0c2-93f9c5c0969b.png'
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

  return (
    <>
      <Card 
        className="overflow-hidden shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer group h-full bg-white"
        onClick={handleCardClick}
        style={{ transform: 'translateZ(0)' }}
      >
        <AspectRatio ratio={3/4} className="bg-white h-full">
          <div className="relative h-full flex flex-col">
            <div className="absolute top-4 right-4 z-10">
              <Avatar className="w-12 h-12 border-2 border-white shadow-sm">
                <AvatarImage 
                  src={collegeLogo} 
                  alt={`${college} Logo`} 
                  className="object-cover w-full h-full"
                />
                <AvatarFallback className="bg-white text-xs">
                  {collegeShortName.substring(0, 2)}
                </AvatarFallback>
              </Avatar>
            </div>
            
            <div className="h-[60%] overflow-hidden">
              <img 
                src={photo} 
                alt={name} 
                loading="lazy"
                className="w-full h-full object-cover transform transition-transform duration-300 will-change-transform group-hover:scale-105"
              />
            </div>
            
            <div className="h-[40%] p-4 flex flex-col justify-between flex-grow relative z-1 bg-white">
              <div>
                <h3 className="text-lg font-serif font-medium line-clamp-1">{name}</h3>
                <p className="text-sm text-gray-500 mt-1 line-clamp-2">{college}</p>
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

export default React.memo(AlumniCard);
