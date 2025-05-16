
import React from 'react';
import AlumniCard from './AlumniCard';

// Import all alumni data
interface Alumnus {
  id: string;
  name: string;
  photo: string;
  college: string;
  collegeId: string;
  collegeLogo: string;
  role: string;
  pdfPages: string[];
}

// Keep only the three specified alumni
const allAlumni: Alumnus[] = [
  {
    id: 'iimb-1',
    name: 'Akansha Chachra',
    photo: '/lovable-uploads/4f42a3e3-c4b2-4284-b3fa-433c7b04bd5d.png',
    college: 'Indian Institute of Management Bangalore',
    collegeId: 'iimb',
    collegeLogo: '/lovable-uploads/IIMB.png',
    role: 'Management Trainee @ HUL',
    pdfPages: [
      `<h2>Akansha Chachra</h2>
      <p>Class of 2020</p>
      <p>Akansha graduated with honors from IIM Bangalore. During her time at IIMB, she was the president of the Marketing Club and interned at Unilever.</p>`,
      `<h2>Career Trajectory</h2>
      <p>After graduation, Akansha joined Amazon as a Product Manager. Within two years, she was promoted to Senior PM and now manages a team working on customer experience initiatives.</p>`,
      `<h2>Key Achievements</h2>
      <ul>
        <li>Led product development for features used by millions of customers</li>
        <li>Named "Rising Star" by Business Today in 2023</li>
        <li>Mentors 3 junior product managers annually</li>
      </ul>`
    ]
  },
  {
    id: 'iimv-1',
    name: 'Tamanna Mankotia',
    photo: '/lovable-uploads/ae1f2802-86cc-49c4-be59-15436154809e.png',
    college: 'Indian Institute of Management Visakhapatnam',
    collegeId: 'iimv',
    collegeLogo: '/lovable-uploads/IIMV.png',
    role: 'Management Trainee @ Havells',
    pdfPages: [
      `<h2>Tamanna Mankotia</h2>
      <p>Class of 2019</p>
      <p>Tamanna graduated from IIM Visakhapatnam with a focus on Strategic Management. She was a key member of the Consulting Club during her MBA.</p>`,
      `<h2>Professional Experience</h2>
      <p>Tamanna joined McKinsey & Company post-MBA and has worked on strategic initiatives for clients across FMCG, Telecom, and Healthcare sectors.</p>`,
      `<h2>Notable Projects</h2>
      <p>Led a digital transformation project for a leading telecom provider that resulted in 35% improvement in customer retention and 20% increase in digital adoption.</p>`
    ]
  },
  {
    id: 'iiml-1',
    name: 'Tanya Bahl',
    photo: '/lovable-uploads/cc0ecc8d-579c-4d8d-a79b-e5f958f80ad4.png',
    college: 'Indian Institute of Management Lucknow',
    collegeId: 'iiml',
    collegeLogo: '/lovable-uploads/IIML.jpeg',
    role: 'Management Trainee @ HUL',
    pdfPages: [
      `<h2>Tanya Bahl</h2>
      <p>Class of 2022</p>
      <p>Tanya graduated from IIM Lucknow with a specialization in Marketing and Finance. She was an active member of the Marketing Club.</p>`,
      `<h2>Professional Journey</h2>
      <p>After graduation, Tanya joined Hindustan Unilever as a Management Trainee. She has been working on strategic brand initiatives across multiple product categories.</p>`,
      `<h2>Notable Projects</h2>
      <p>Tanya led a successful market penetration strategy for rural India, increasing product adoption by 27% in targeted regions within six months.</p>`
    ]
  },
  {
    id: 'iima-1',
    name: 'Kislaya',
    photo: '/lovable-uploads/cff2b7b9-8029-4cb6-9e06-d2abe12e4fa8.png',
    college: 'Indian Institute of Management Ahmedabad',
    collegeId: 'iima',
    collegeLogo: '/lovable-uploads/33a1d3a5-bb6e-41be-9072-475d1eb4b01d.png',
    role: 'Management Trainee @ TAS',
    pdfPages: [
      `<h2>Kislaya</h2>
      <p>Class of 2023</p>
      <p>Kislaya graduated from IIM Ahmedabad with a focus on Strategy and Leadership. During his time at IIMA, he was actively involved in various campus initiatives.</p>`,
      `<h2>Professional Journey</h2>
      <p>After graduation, Kislaya joined Tata Administrative Services (TAS) as a Management Trainee, working on strategic initiatives across the Tata Group.</p>`,
      `<h2>Notable Achievements</h2>
      <p>Kislaya has shown exceptional leadership skills and strategic thinking in his role, contributing to key business transformation projects.</p>`
    ]
  }
];

const AlumniGrid: React.FC = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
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
