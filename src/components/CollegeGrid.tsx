
import React from 'react';
import { Link } from 'react-router-dom';

interface College {
  id: string;
  name: string;
  shortName: string;
  logo: string;
}

const colleges: College[] = [
  { id: 'iimb', name: 'Indian Institute of Management Bangalore', shortName: 'IIMB', logo: `${import.meta.env.BASE_URL}lovable-uploads/IIMB.png` },
  { id: 'iiml', name: 'Indian Institute of Management Lucknow', shortName: 'IIML', logo: `${import.meta.env.BASE_URL}lovable-uploads/IIML.jpeg` },
  { id: 'iimv', name: 'Indian Institute of Management Visakhapatnam', shortName: 'IIMV', logo: `${import.meta.env.BASE_URL}lovable-uploads/IIMV.png` },
  { id: 'iima', name: 'Indian Institute of Management Ahmedabad', shortName: 'IIMA', logo: `${import.meta.env.BASE_URL}lovable-uploads/IIMA.png` },
  { id: 'spjimr', name: 'S.P. Jain Institute of Management and Research', shortName: 'SPJIMR', logo: `${import.meta.env.BASE_URL}lovable-uploads/SPJIMR.jpg` },
  { id: 'mdi', name: 'Management Development Institute', shortName: 'MDI', logo: `${import.meta.env.BASE_URL}lovable-uploads/MDI.jpeg` },
  { id: 'xlri', name: 'Xavier School of Management', shortName: 'XLRI', logo: `${import.meta.env.BASE_URL}lovable-uploads/XLRI.jpeg` },
  { id: 'nit', name: 'National Institute of Technology', shortName: 'NIT', logo: `${import.meta.env.BASE_URL}lovable-uploads/NIT.png` },
  { id: 'iit', name: 'Indian Institute of Technology', shortName: 'IIT', logo: `${import.meta.env.BASE_URL}lovable-uploads/IIT.png` },
  { id: 'bits', name: 'Birla Institute of Technology and Science', shortName: 'BITS', logo: `${import.meta.env.BASE_URL}lovable-uploads/BITS.jpg` },
];

const CollegeGrid: React.FC = () => {
  return (
    <div className="py-16 max-w-4xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
        {colleges.map((college) => (
          <div key={college.id} className="border-b border-gray-200 pb-2">
            <Link 
              to={`/college/${college.id}`} 
              className="college-link group flex items-center"
            >
              <div className="w-10 h-10 mr-3 flex items-center justify-center">
                <img 
                  src={college.logo} 
                  alt={`${college.name} Logo`} 
                  className="max-w-full max-h-full object-contain grayscale"
                />
              </div>
              <div>
                <span className="text-xl md:text-2xl font-serif block">{college.shortName}</span>
                <span className="text-sm text-gray-500 mt-1 block transition-opacity duration-300 opacity-0 group-hover:opacity-100">
                  {college.name}
                </span>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CollegeGrid;
