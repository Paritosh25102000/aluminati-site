
import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface CarouselViewerProps {
  pages: string[];
}

const CarouselViewer: React.FC<CarouselViewerProps> = ({ pages }) => {
  const [currentPage, setCurrentPage] = useState(0);

  const handlePrevious = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentPage((prev) => (prev > 0 ? prev - 1 : prev));
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentPage((prev) => (prev < pages.length - 1 ? prev + 1 : prev));
  };

  return (
    <div className="h-full relative">
      <div className="flex h-full overflow-hidden">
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
              <div className="h-full w-full flex items-center justify-center p-8 bg-gray-50">
                <div className="bg-white p-6 max-w-full shadow-sm">
                  <div className="prose prose-lg max-w-none">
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
          className="p-2 bg-white border border-gray-200 disabled:opacity-50"
        >
          <ChevronLeft size={16} />
        </button>
        <button 
          onClick={handleNext}
          disabled={currentPage === pages.length - 1}
          className="p-2 bg-white border border-gray-200 disabled:opacity-50"
        >
          <ChevronRight size={16} />
        </button>
      </div>
      
      {/* Page indicator */}
      <div className="absolute bottom-4 left-4 bg-white px-2 py-1 text-xs border border-gray-200">
        {currentPage + 1} / {pages.length}
      </div>
    </div>
  );
};

export default CarouselViewer;
