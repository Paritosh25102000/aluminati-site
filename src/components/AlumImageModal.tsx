
import React from 'react';
import { Dialog, DialogContent } from "@/components/ui/dialog";

interface AlumImageModalProps {
  isOpen: boolean;
  onClose: () => void;
  images: string[];
  name: string;
}

const AlumImageModal: React.FC<AlumImageModalProps> = ({ 
  isOpen, 
  onClose, 
  images, 
  name 
}) => {
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-[90vw] sm:max-w-[80vw] md:max-w-[85vw] lg:max-w-[90vw] p-1 sm:p-2 bg-background/80 backdrop-blur-lg border-none">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 md:gap-4">
          {images.map((image, index) => (
            <div key={index} className="w-full overflow-hidden rounded-lg">
              <img 
                src={image} 
                alt={`${name} - Image ${index + 1}`} 
                className="w-full h-auto"
              />
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AlumImageModal;
