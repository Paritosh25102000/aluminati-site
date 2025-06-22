
import React from 'react';
import AlumniCard from './AlumniCard';
import { allAlumni } from '../data/alumniData';

const AlumniGrid: React.FC = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
      {allAlumni.map((alumnus) => (
        <AlumniCard 
          key={alumnus.id}
          id={alumnus.id}
          name={alumnus.name}
          photo={alumnus.photo}
          college={alumnus.college}
          collegeLogo={alumnus.collegeLogo}
          collegeShortName={alumnus.collegeId.toUpperCase()}
          role={alumnus.role}
          pdfPages={alumnus.pdfPages}
        />
      ))}
    </div>
  );
};

export default AlumniGrid;
