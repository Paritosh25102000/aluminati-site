
import React from 'react';
import { Link } from 'react-router-dom';

interface College {
  id: string;
  name: string;
  shortName: string;
}

const colleges: College[] = [
  { id: 'harvard', name: 'Harvard University', shortName: 'Harvard' },
  { id: 'stanford', name: 'Stanford University', shortName: 'Stanford' },
  { id: 'mit', name: 'Massachusetts Institute of Technology', shortName: 'MIT' },
  { id: 'yale', name: 'Yale University', shortName: 'Yale' },
  { id: 'princeton', name: 'Princeton University', shortName: 'Princeton' },
  { id: 'oxford', name: 'University of Oxford', shortName: 'Oxford' },
  { id: 'cambridge', name: 'University of Cambridge', shortName: 'Cambridge' },
  { id: 'columbia', name: 'Columbia University', shortName: 'Columbia' },
  { id: 'iiml', name: 'Indian Institute of Management Lucknow', shortName: 'IIML' },
  { id: 'iitb', name: 'Indian Institute of Technology Bombay', shortName: 'IIT Bombay' },
  { id: 'iitd', name: 'Indian Institute of Technology Delhi', shortName: 'IIT Delhi' },
  { id: 'lse', name: 'London School of Economics', shortName: 'LSE' },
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
