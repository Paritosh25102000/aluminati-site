
import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

interface CarouselViewerProps {
  pages: string[];
}

const CarouselViewer: React.FC<CarouselViewerProps> = ({ pages }) => {
  const [currentPage, setCurrentPage] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const handlePrevious = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentPage((prev) => (prev > 0 ? prev - 1 : prev));
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentPage((prev) => (prev < pages.length - 1 ? prev + 1 : prev));
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isSwipeLeft = distance > 50;
    const isSwipeRight = distance < -50;
    
    if (isSwipeLeft && currentPage < pages.length - 1) {
      setCurrentPage(prev => prev + 1);
    }
    
    if (isSwipeRight && currentPage > 0) {
      setCurrentPage(prev => prev - 1);
    }
    
    setTouchStart(null);
    setTouchEnd(null);
  };

  const handleClose = (e: React.MouseEvent) => {
    e.stopPropagation();
    // This will trigger the parent component's click handler
    // which will flip the card back
  };

  return (
    <div className="h-full relative">
      <div 
        className="flex h-full overflow-hidden"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div 
          className="flex transition-transform duration-500 ease-in-out h-full"
          style={{ transform: `translateX(-${currentPage * 100}%)`, width: `${pages.length * 100}%` }}
        >
          {pages.map((page, index) => (
            <div 
              key={index} 
              className="h-full" 
              style={{ width: `${100 / pages.length}%` }}
            >
              <div className="h-full w-full flex items-center justify-center p-6 bg-gray-50">
                <div className="bg-white p-6 max-w-full shadow-sm overflow-auto max-h-full">
                  <div className="prose prose-sm max-w-none">
                    <div dangerouslySetInnerHTML={{ __html: page }} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Navigation controls */}
      <div className="absolute bottom-4 right-4 flex space-x-2">
        <button 
          onClick={handlePrevious}
          disabled={currentPage === 0}
          className="p-2 bg-white border border-gray-200 disabled:opacity-50 rounded-full"
        >
          <ChevronLeft size={16} />
        </button>
        <button 
          onClick={handleNext}
          disabled={currentPage === pages.length - 1}
          className="p-2 bg-white border border-gray-200 disabled:opacity-50 rounded-full"
        >
          <ChevronRight size={16} />
        </button>
      </div>
      
      {/* Page indicator */}
      <div className="absolute bottom-4 left-4 bg-white px-2 py-1 text-xs border border-gray-200 rounded-full">
        {currentPage + 1} / {pages.length}
      </div>
      
      {/* Close button */}
      <button 
        onClick={handleClose}
        className="absolute top-4 right-4 z-10 p-2 bg-white border border-gray-200 text-xs rounded-full shadow-sm hover:bg-gray-50"
      >
        <X size={16} />
      </button>
      
      {/* Swipe indicator - only show on first page and if there are more pages */}
      {currentPage === 0 && pages.length > 1 && (
        <div className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-black bg-opacity-30 text-white p-2 rounded-full animate-pulse">
          <ChevronRight size={16} />
        </div>
      )}
    </div>
  );
};

export default CarouselViewer;
