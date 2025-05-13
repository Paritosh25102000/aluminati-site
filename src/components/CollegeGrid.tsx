
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

interface College {
  id: string;
  name: string;
  shortName: string;
  logo: string;
}

const colleges: College[] = [
  { 
    id: 'iimb', 
    name: 'Indian Institute of Management Bangalore', 
    shortName: 'IIMB',
    logo: 'https://www.iimb.ac.in/sites/default/files/inline-images/iim-b-logo.png'
  },
  { 
    id: 'iiml', 
    name: 'Indian Institute of Management Lucknow', 
    shortName: 'IIML',
    logo: 'https://www.iiml.ac.in/sites/default/files/IIML_Logo_0.png'
  },
  { 
    id: 'iimv', 
    name: 'Indian Institute of Management Visakhapatnam', 
    shortName: 'IIMV',
    logo: 'https://www.iimv.ac.in/images/IIMV_Logo.png'
  },
  { 
    id: 'iima', 
    name: 'Indian Institute of Management Ahmedabad', 
    shortName: 'IIMA',
    logo: 'https://www.iima.ac.in/themes/iima/assets/images/iima-logo.png'
  },
  { 
    id: 'spjimr', 
    name: 'S.P. Jain Institute of Management and Research', 
    shortName: 'SPJIMR',
    logo: 'https://www.spjimr.org/sites/default/files/SpjimrLogo.png'
  },
  { 
    id: 'mdi', 
    name: 'Management Development Institute', 
    shortName: 'MDI',
    logo: 'https://www.mdi.ac.in/images/logo.png'
  },
  { 
    id: 'xlri', 
    name: 'Xavier School of Management', 
    shortName: 'XLRI',
    logo: 'https://www.xlri.ac.in/images/xlri-logo.png'
  },
  { 
    id: 'nit', 
    name: 'National Institute of Technology', 
    shortName: 'NIT',
    logo: 'https://www.nitk.ac.in/design/front/assets/images/nitk-logo-dark.svg'
  },
  { 
    id: 'iit', 
    name: 'Indian Institute of Technology', 
    shortName: 'IIT',
    logo: 'https://www.iitb.ac.in/sites/www.iitb.ac.in/themes/touchm/logo.png'
  },
  { 
    id: 'bits', 
    name: 'Birla Institute of Technology and Science', 
    shortName: 'BITS',
    logo: 'https://www.bits-pilani.ac.in/Uploads/University/GJBits-Logo.png'
  },
];

const CollegeGrid: React.FC = () => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  
  return (
    <div className="py-16 max-w-4xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
        {colleges.map((college) => (
          <div 
            key={college.id} 
            className={`border-b border-gray-200 pb-4 transition-all duration-500 ${
              hoveredId === college.id ? 'scale-105' : ''
            }`}
            onMouseEnter={() => setHoveredId(college.id)}
            onMouseLeave={() => setHoveredId(null)}
          >
            <Link 
              to={`/college/${college.id}`} 
              className="college-link group flex items-center"
            >
              <div className="w-12 h-12 mr-4 overflow-hidden grayscale hover:grayscale-0 transition-all duration-300">
                <img 
                  src={college.logo} 
                  alt={`${college.shortName} logo`}
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://via.placeholder.com/48?text=' + college.shortName;
                  }}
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
