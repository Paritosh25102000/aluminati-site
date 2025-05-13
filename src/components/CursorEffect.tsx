
import React, { useEffect, useState } from 'react';

const CursorEffect: React.FC = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  
  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };
    
    window.addEventListener('mousemove', updateMousePosition);
    
    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
    };
  }, []);

  return (
    <>
      <div 
        className="fixed pointer-events-none w-5 h-5 rounded-full bg-black mix-blend-difference z-50 transform -translate-x-1/2 -translate-y-1/2 transition-transform duration-100 ease-out"
        style={{ 
          left: `${position.x}px`, 
          top: `${position.y}px`,
          transition: 'transform 0.15s ease-out, width 0.3s ease, height 0.3s ease'
        }} 
      />
      <div 
        className="fixed pointer-events-none w-10 h-10 rounded-full bg-black opacity-20 z-40 transform -translate-x-1/2 -translate-y-1/2"
        style={{ 
          left: `${position.x}px`, 
          top: `${position.y}px`,
          transition: 'all 0.4s cubic-bezier(0.1, 0.82, 0.76, 0.965) 0.1s' 
        }} 
      />
    </>
  );
};

export default CursorEffect;
