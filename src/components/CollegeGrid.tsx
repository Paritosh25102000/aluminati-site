
import React from 'react';
import { Link } from 'react-router-dom';

interface College {
  id: string;
  name: string;
  shortName: string;
}

const colleges: College[] = [
  { id: 'iimb', name: 'Indian Institute of Management Bangalore', shortName: 'IIMB' },
  { id: 'iiml', name: 'Indian Institute of Management Lucknow', shortName: 'IIML' },
  { id: 'iimv', name: 'Indian Institute of Management Visakhapatnam', shortName: 'IIMV' },
  { id: 'iima', name: 'Indian Institute of Management Ahmedabad', shortName: 'IIMA' },
  { id: 'spjimr', name: 'S.P. Jain Institute of Management and Research', shortName: 'SPJIMR' },
  { id: 'mdi', name: 'Management Development Institute', shortName: 'MDI' },
  { id: 'xlri', name: 'Xavier School of Management', shortName: 'XLRI' },
  { id: 'nit', name: 'National Institute of Technology', shortName: 'NIT' },
  { id: 'iit', name: 'Indian Institute of Technology', shortName: 'IIT' },
  { id: 'bits', name: 'Birla Institute of Technology and Science', shortName: 'BITS' },
];

const CollegeGrid: React.FC = () => {
  return (
    <div className="py-16 max-w-4xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
        {colleges.map((college) => (
          <div key={college.id} className="border-b border-gray-200 pb-2">
            <Link 
              to={`/college/${college.id}`} 
              className="college-link group"
            >
              <span className="text-xl md:text-2xl font-serif block">{college.shortName}</span>
              <span className="text-sm text-gray-500 mt-1 block transition-opacity duration-300 opacity-0 group-hover:opacity-100">
                {college.name}
              </span>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CollegeGrid;
