
import React, { useState, useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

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
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [imageLoaded, setImageLoaded] = useState<boolean[]>([]);

  useEffect(() => {
    if (isOpen) {
      setCurrentImageIndex(0);
      setImageLoaded(new Array(images.length).fill(false));
      // Preload first image immediately
      if (images.length > 0) {
        const img = new Image();
        img.onload = () => setImageLoaded(prev => {
          const newState = [...prev];
          newState[0] = true;
          return newState;
        });
        img.src = images[0];
      }
    }
  }, [isOpen, images]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handlePrevious = useCallback(() => {
    setCurrentImageIndex((prev) => {
      const newIndex = prev > 0 ? prev - 1 : images.length - 1;
      // Preload previous image
      if (!imageLoaded[newIndex] && images[newIndex]) {
        const img = new Image();
        img.onload = () => setImageLoaded(prevLoaded => {
          const newState = [...prevLoaded];
          newState[newIndex] = true;
          return newState;
        });
        img.src = images[newIndex];
      }
      return newIndex;
    });
  }, [images, imageLoaded]);

  const handleNext = useCallback(() => {
    setCurrentImageIndex((prev) => {
      const newIndex = prev < images.length - 1 ? prev + 1 : 0;
      // Preload next image
      if (!imageLoaded[newIndex] && images[newIndex]) {
        const img = new Image();
        img.onload = () => setImageLoaded(prevLoaded => {
          const newState = [...prevLoaded];
          newState[newIndex] = true;
          return newState;
        });
        img.src = images[newIndex];
      }
      return newIndex;
    });
  }, [images, imageLoaded]);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      onClose();
    } else if (e.key === 'ArrowLeft') {
      handlePrevious();
    } else if (e.key === 'ArrowRight') {
      handleNext();
    }
  }, [onClose, handlePrevious, handleNext]);

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      return () => document.removeEventListener('keydown', handleKeyDown);
    }
  }, [isOpen, handleKeyDown]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal content - optimized mobile sizing */}
      <div className="relative z-10 w-full h-full max-w-3xl max-h-[90vh] mx-1 md:mx-4 flex items-center justify-center">
        <div className="relative w-full h-full md:h-auto bg-white rounded-none md:rounded-lg overflow-hidden shadow-2xl">
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-1 right-1 md:top-3 md:right-3 z-20 p-1.5 md:p-2 bg-white/90 hover:bg-white rounded-full shadow-lg transition-colors"
          >
            <X size={16} className="md:w-5 md:h-5" />
          </button>

          {/* Navigation buttons - optimized mobile positioning */}
          {images.length > 1 && (
            <>
              <button
                onClick={handlePrevious}
                className="absolute left-1 md:left-3 top-1/2 -translate-y-1/2 z-20 p-1 md:p-1.5 bg-white/90 hover:bg-white rounded-full shadow-lg transition-colors"
              >
                <ChevronLeft size={16} className="md:w-5 md:h-5" />
              </button>
              <button
                onClick={handleNext}
                className="absolute right-1 md:right-3 top-1/2 -translate-y-1/2 z-20 p-1 md:p-1.5 bg-white/90 hover:bg-white rounded-full shadow-lg transition-colors"
              >
                <ChevronRight size={16} className="md:w-5 md:h-5" />
              </button>
            </>
          )}

          {/* Image container - optimized for mobile with better aspect ratio */}
          <div className="w-full h-full md:h-[75vh] flex items-center justify-center bg-gray-50">
            {imageLoaded[currentImageIndex] ? (
              <img
                src={images[currentImageIndex]}
                alt={`${name} - Image ${currentImageIndex + 1}`}
                className="w-full h-full object-contain max-h-full"
                loading="eager"
                decoding="async"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
              </div>
            )}
          </div>

          {/* Image counter - optimized mobile positioning */}
          {images.length > 1 && (
            <div className="absolute bottom-1 md:bottom-3 left-1/2 -translate-x-1/2 bg-black/70 text-white px-2 md:px-3 py-1 rounded-full text-xs md:text-sm">
              {currentImageIndex + 1} / {images.length}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AlumImageModal;
