import React, { useState, useMemo, useCallback } from 'react';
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

  // Map specific alumni to their images with lazy loading optimization
  const getAlumImages = useCallback((id: string) => {
    const imageMap: Record<string, string[]> = {
      'iimb-1': [
        `${import.meta.env.BASE_URL}lovable-uploads/969a824c-fb60-4498-9393-beb78f181d77.png`,
        `${import.meta.env.BASE_URL}lovable-uploads/a7613b92-49dc-4746-a16a-dcad5692b787.png`,
        `${import.meta.env.BASE_URL}lovable-uploads/829d5e66-5ccd-4a9a-8637-1dbdb604e7f1.png`
      ],
      'iimv-1': [
        `${import.meta.env.BASE_URL}lovable-uploads/c54040a0-0158-49ff-b6f5-fb44a55c086d.png`,
        `${import.meta.env.BASE_URL}lovable-uploads/961a3fbb-61f6-40f1-b4dc-6e377a279714.png`,
        `${import.meta.env.BASE_URL}lovable-uploads/e1632172-fa6e-4ced-bad6-869fc5f09bb6.png`
      ],
      'iiml-1': [
        `${import.meta.env.BASE_URL}lovable-uploads/56a9a73a-5953-48e9-af98-431c305497cc.png`,
        `${import.meta.env.BASE_URL}lovable-uploads/36fa225d-a77c-4dd9-91c5-17efa01a558d.png`,
        `${import.meta.env.BASE_URL}lovable-uploads/64fd8b28-e2d0-419f-adb2-c59d4f8b6b94.png`
      ],
      'iima-1': [
        `${import.meta.env.BASE_URL}lovable-uploads/9ba1664c-713a-4bec-9500-dedacdfd4cf3.png`,
        `${import.meta.env.BASE_URL}lovable-uploads/e712e107-b0e9-4d2a-bdd3-eca8cb566f99.png`,
        `${import.meta.env.BASE_URL}lovable-uploads/063e6ea6-53fe-46e0-91cb-4b758a770174.png`
      ],
      'mit-wpu-1': [
        `${import.meta.env.BASE_URL}lovable-uploads/dc48b086-dc07-41f8-87b3-e4d877724ecb.png`,
        `${import.meta.env.BASE_URL}lovable-uploads/a0408e61-bc12-41ec-8519-25688a1a771b.png`,
        `${import.meta.env.BASE_URL}lovable-uploads/403a7e5b-e28f-4428-9f61-4f50fbdee1f2.png`
      ],
      'iit-madras-1': [
        `${import.meta.env.BASE_URL}lovable-uploads/6237e7bc-bc3a-4d19-963f-c64908a1ae87.png`,
        `${import.meta.env.BASE_URL}lovable-uploads/be34f8a5-2092-4990-ae0a-a895daa7b940.png`,
        `${import.meta.env.BASE_URL}lovable-uploads/9f93eded-a3a2-45ec-9498-eaae3be52697.png`
      ],
      'iimk-1': [
        `${import.meta.env.BASE_URL}lovable-uploads/2afb9fac-8e92-4087-9757-c0502929e9b9.png`,
        `${import.meta.env.BASE_URL}lovable-uploads/4f68e6e0-fc29-493a-b51c-c2bf05f0f6fb.png`,
        `${import.meta.env.BASE_URL}lovable-uploads/c25363d4-66ae-49d9-8113-fbc239a0e9a6.png`
      ],
      'nmims-1': [
        `${import.meta.env.BASE_URL}lovable-uploads/01c095e9-878c-4112-87f5-662380d92df5.png`,
        `${import.meta.env.BASE_URL}lovable-uploads/b659fd39-184c-418d-a04c-f8d4a23d9b63.png`,
        `${import.meta.env.BASE_URL}lovable-uploads/7bb53ca6-9411-4e81-afc6-4eb808d8cf8d.png`
      ],
      'ramjas-1': [
        `${import.meta.env.BASE_URL}lovable-uploads/64297966-9970-4616-927b-3743f1431e90.png`,
        `${import.meta.env.BASE_URL}lovable-uploads/9a90de7d-3180-4499-8b79-64a70fceae59.png`,
        `${import.meta.env.BASE_URL}lovable-uploads/026b4b9a-5dd8-49df-9cde-9b684a992741.png`
      ],
      'spjimr-1': [
        `${import.meta.env.BASE_URL}lovable-uploads/8d56de29-d945-4c88-9c5f-e515fd3da5ce.png`,
        `${import.meta.env.BASE_URL}lovable-uploads/9447302c-88f1-46a0-957d-df814e4d1815.png`,
        `${import.meta.env.BASE_URL}lovable-uploads/f90dece1-1fc3-4033-9dfa-382e2d63fbfa.png`
      ],
      'mdi-1': [
        `${import.meta.env.BASE_URL}lovable-uploads/03a1e859-7b7f-4942-bbae-b9aec649e134.png`,
        `${import.meta.env.BASE_URL}lovable-uploads/fef4b074-97ba-4f65-bdf5-a75916c67703.png`,
        `${import.meta.env.BASE_URL}lovable-uploads/fda502f6-9dc1-4761-b0b2-cd3d297bde3f.png`
      ],
      'nit-surathkal-1': [
        `${import.meta.env.BASE_URL}lovable-uploads/615cfb39-d53a-40ce-9e93-1e1a7cc7889d.png`,
        `${import.meta.env.BASE_URL}lovable-uploads/48f5ed0b-69f5-4f34-8b19-85a7c8441fa1.png`,
        `${import.meta.env.BASE_URL}lovable-uploads/0f1877c2-a9e7-4b5d-b731-33a9e86198a2.png`
      ],
      'isb-1': [
        `${import.meta.env.BASE_URL}lovable-uploads/caa6d9d8-b57d-48b3-b6a8-9d3a737dfb0f.png`,
        `${import.meta.env.BASE_URL}lovable-uploads/0bf25421-d360-4115-b5f6-781ca6a1579b.png`,
        `${import.meta.env.BASE_URL}lovable-uploads/a8d968b6-daac-4bd8-8937-422eb39c79f3.png`
      ],
      'xlri-1': [
        `${import.meta.env.BASE_URL}lovable-uploads/6c93ec70-2976-4f93-81df-fb06d64eb8f3.png`,
        `${import.meta.env.BASE_URL}lovable-uploads/d6697e04-6d49-4895-9685-180bbd980b4f.png`,
        `${import.meta.env.BASE_URL}lovable-uploads/81a8d6e9-4d3f-46e6-81d6-98a529f9fbe1.png`
      ],
      'iisc-1': [
        `${import.meta.env.BASE_URL}lovable-uploads/ca86676c-5a88-458f-8c10-b1d4f365394c.png`,
        `${import.meta.env.BASE_URL}lovable-uploads/adde5f74-1226-41d9-8a27-7ab3a0154431.png`,
        `${import.meta.env.BASE_URL}lovable-uploads/143661d7-92a7-4b9b-9905-445a878d154e.png`
      ],
      'columbia-1': [
        `${import.meta.env.BASE_URL}lovable-uploads/4325c344-8dc1-49ad-a543-23d583972d08.png`,
        `${import.meta.env.BASE_URL}lovable-uploads/859ba86b-a26d-4c6c-a32b-cd8bb46cac73.png`,
        `${import.meta.env.BASE_URL}lovable-uploads/fcb2a6c5-044e-4624-b3a2-e93cf2d3c8d0.png`,
        `${import.meta.env.BASE_URL}lovable-uploads/7bc8057a-433a-418f-a535-ba8ec98d3f4f.png`,
        `${import.meta.env.BASE_URL}lovable-uploads/8e192729-77e8-404c-bae0-4ed479777a45.png`
      ]
    };
    
    return imageMap[id] || pdfPages.map((_, index) => `https://picsum.photos/800/600?random=${id}-${index}`);
  }, [pdfPages]);

  // Memoize the alumni images for better performance
  const alumImages = useMemo(() => getAlumImages(id), [id, getAlumImages]);

  const handleCardClick = useCallback(() => {
    setIsModalOpen(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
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
            {/* College logo badge - optimized sizes */}
            <div className="absolute top-2 md:top-3 right-2 md:right-3 z-10">
              <Avatar className="w-6 h-6 md:w-8 md:h-8 lg:w-9 lg:h-9 border-2 border-white shadow-sm">
                <AvatarImage 
                  src={collegeLogo} 
                  alt={`${college} Logo`} 
                  className="object-cover"
                  loading="lazy"
                />
                <AvatarFallback className="bg-white text-xs">
                  {collegeShortName.substring(0, 2)}
                </AvatarFallback>
              </Avatar>
            </div>
            
            {/* Photo - optimized loading */}
            <div className="h-[65%] overflow-hidden">
              <img 
                src={photo} 
                alt={name} 
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transform transition-transform duration-300 will-change-transform group-hover:scale-105"
                style={{ 
                  contentVisibility: 'auto'
                }}
              />
            </div>
            
            {/* Info section - optimized mobile spacing */}
            <div className="h-[35%] p-2 md:p-3 lg:p-4 flex flex-col justify-between flex-grow relative z-1 bg-white">
              <div>
                <h3 className="text-sm md:text-base lg:text-lg font-serif font-medium line-clamp-1 text-gray-900 mb-1">{name}</h3>
                <p className="text-xs md:text-sm text-gray-600 line-clamp-2 mb-1 md:mb-2">{college}</p>
              </div>
              <p className="text-xs md:text-sm font-medium line-clamp-2 text-gray-900">{role}</p>
            </div>
          </div>
        </AspectRatio>
      </Card>

      <AlumImageModal 
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        images={alumImages}
        name={name}
      />
    </>
  );
};

export default React.memo(AlumniCard);
