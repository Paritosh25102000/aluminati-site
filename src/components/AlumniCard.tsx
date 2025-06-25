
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
    } else if (id === 'mit-wpu-1') {
      // Using the uploaded images for Nandini Joshi
      return [
        '/lovable-uploads/dc48b086-dc07-41f8-87b3-e4d877724ecb.png',
        '/lovable-uploads/a0408e61-bc12-41ec-8519-25688a1a771b.png',
        '/lovable-uploads/403a7e5b-e28f-4428-9f61-4f50fbdee1f2.png'
      ];
    } else if (id === 'iit-madras-1') {
      // Using the uploaded images for Siddhi Pitale
      return [
        '/lovable-uploads/6237e7bc-bc3a-4d19-963f-c64908a1ae87.png',
        '/lovable-uploads/be34f8a5-2092-4990-ae0a-a895daa7b940.png',
        '/lovable-uploads/9f93eded-a3a2-45ec-9498-eaae3be52697.png'
      ];
    } else if (id === 'iimk-1') {
      // Using the uploaded images for Anshu Chowdhary
      return [
        '/lovable-uploads/2afb9fac-8e92-4087-9757-c0502929e9b9.png',
        '/lovable-uploads/4f68e6e0-fc29-493a-b51c-c2bf05f0f6fb.png',
        '/lovable-uploads/c25363d4-66ae-49d9-8113-fbc239a0e9a6.png'
      ];
    } else if (id === 'nmims-1') {
      // Using the uploaded images for Aditi Banerjee
      return [
        '/lovable-uploads/01c095e9-878c-4112-87f5-662380d92df5.png',
        '/lovable-uploads/b659fd39-184c-418d-a04c-f8d4a23d9b63.png',
        '/lovable-uploads/7bb53ca6-9411-4e81-afc6-4eb808d8cf8d.png'
      ];
    } else if (id === 'ramjas-1') {
      // Correct carousel images for Vansh Kumar Sharma
      return [
        '/lovable-uploads/64297966-9970-4616-927b-3743f1431e90.png',
        '/lovable-uploads/9a90de7d-3180-4499-8b79-64a70fceae59.png',
        '/lovable-uploads/026b4b9a-5dd8-49df-9cde-9b684a992741.png'
      ];
    } else if (id === 'spjimr-1') {
      // Correct carousel images for Prince Bothara
      return [
        '/lovable-uploads/8d56de29-d945-4c88-9c5f-e515fd3da5ce.png',
        '/lovable-uploads/9447302c-88f1-46a0-957d-df814e4d1815.png',
        '/lovable-uploads/f90dece1-1fc3-4033-9dfa-382e2d63fbfa.png'
      ];
    } else if (id === 'mdi-1') {
      // Correct carousel images for Mehak Rathi
      return [
        '/lovable-uploads/03a1e859-7b7f-4942-bbae-b9aec649e134.png',
        '/lovable-uploads/fef4b074-97ba-4f65-bdf5-a75916c67703.png',
        '/lovable-uploads/fda502f6-9dc1-4761-b0b2-cd3d297bde3f.png'
      ];
    } else if (id === 'nit-surathkal-1') {
      // Correct carousel images for Kedar Joshi
      return [
        '/lovable-uploads/615cfb39-d53a-40ce-9e93-1e1a7cc7889d.png',
        '/lovable-uploads/48f5ed0b-69f5-4f34-8b19-85a7c8441fa1.png',
        '/lovable-uploads/0f1877c2-a9e7-4b5d-b731-33a9e86198a2.png'
      ];
    } else if (id === 'isb-1') {
      // ISB testimonial carousel images for Saksham Bhatia
      return [
        '/lovable-uploads/caa6d9d8-b57d-48b3-b6a8-9d3a737dfb0f.png',
        '/lovable-uploads/0bf25421-d360-4115-b5f6-781ca6a1579b.png',
        '/lovable-uploads/a8d968b6-daac-4bd8-8937-422eb39c79f3.png'
      ];
    } else if (id === 'xlri-1') {
      // XLRI testimonial carousel images for Mansi Tyagi
      return [
        '/lovable-uploads/b9c41e64-1a84-4e9f-b5a6-8c7d3f2e8a19.png',
        '/lovable-uploads/7a3b6c95-2d8f-4e1a-9b5c-6f4e8d7a2c31.png',
        '/lovable-uploads/4e9f2a8b-6c5d-3f1e-8a7b-9c4d2e6f8a51.png'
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
        style={{ transform: 'translateZ(0)' }} // Hardware acceleration for smoother animations
      >
        <AspectRatio ratio={3/5} className="bg-white h-full">
          <div className="relative h-full flex flex-col">
            {/* College logo badge - Using Avatar component for perfect circles */}
            <div className="absolute top-4 right-4 z-10">
              <Avatar className="w-12 h-12 border-2 border-white shadow-sm">
                <AvatarImage 
                  src={collegeLogo} 
                  alt={`${college} Logo`} 
                  className="object-cover" // Changed from object-contain to object-cover to fill the circle
                />
                <AvatarFallback className="bg-white text-xs">
                  {collegeShortName.substring(0, 2)}
                </AvatarFallback>
              </Avatar>
            </div>
            
            {/* Photo with optimized rendering */}
            <div className="h-[65%] overflow-hidden">
              <img 
                src={photo} 
                alt={name} 
                loading="lazy"
                className="w-full h-full object-cover transform transition-transform duration-300 will-change-transform group-hover:scale-105"
              />
            </div>
            
            {/* Info section - plain white background with improved text contrast */}
            <div className="h-[35%] p-4 flex flex-col justify-between flex-grow relative z-1 bg-white">
              <div>
                <h3 className="text-lg font-serif font-medium line-clamp-1 text-gray-900 mb-1">{name}</h3>
                <p className="text-sm text-gray-600 line-clamp-2 mb-2">{college}</p>
              </div>
              <p className="text-sm font-medium line-clamp-2 text-gray-900">{role}</p>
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
