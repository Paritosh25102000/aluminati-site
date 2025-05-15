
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

// Combine all alumni from different colleges into a single array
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
    name: 'Tammanna Mankotia',
    photo: '/lovable-uploads/ae1f2802-86cc-49c4-be59-15436154809e.png',
    college: 'Indian Institute of Management Visakhapatnam',
    collegeId: 'iimv',
    collegeLogo: '/lovable-uploads/IIMV.png',
    role: 'Management Trainee @ Havells',
    pdfPages: [
      `<h2>Tammanna Mankotia</h2>
      <p>Class of 2019</p>
      <p>Tammanna graduated from IIM Visakhapatnam with a focus on Strategic Management. She was a key member of the Consulting Club during her MBA.</p>`,
      `<h2>Professional Experience</h2>
      <p>Tammanna joined McKinsey & Company post-MBA and has worked on strategic initiatives for clients across FMCG, Telecom, and Healthcare sectors.</p>`,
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
    id: 'spjimr-1',
    name: 'Prince Bothara',
    photo: 'https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    college: 'S.P. Jain Institute of Management and Research',
    collegeId: 'spjimr',
    collegeLogo: '/lovable-uploads/SPJIMR.jpg',
    role: 'Fintech Entrepreneur',
    pdfPages: [
      `<h2>Prince Bothara</h2>
      <p>Class of 2017</p>
      <p>Prince graduated from SPJIMR with a focus on Entrepreneurship and Finance. He was known for his innovative ideas during his time at the institute.</p>`,
      `<h2>Entrepreneurial Journey</h2>
      <p>After SPJIMR, Prince founded FinEdge, a fintech platform that simplifies investments for young professionals. The company raised $3M in Series A funding in 2021.</p>`,
      `<h2>Vision & Impact</h2>
      <p>"Financial literacy shouldn't be a privilege. We're making it accessible to everyone." His platform now serves over 200,000 users across India.</p>`
    ]
  },
  {
    id: 'nit-1',
    name: 'Kedar Joshi',
    photo: 'https://images.unsplash.com/photo-1452960962994-acf4fd70b632?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    college: 'National Institute of Technology',
    collegeId: 'nit',
    collegeLogo: '/lovable-uploads/NIT.png',
    role: 'Software Engineer',
    pdfPages: [
      `<h2>Kedar Joshi</h2>
      <p>Class of 2018</p>
      <p>Kedar graduated from NIT with a degree in Computer Science. He was a top performer and led the college's coding team to national championships.</p>`,
      `<h2>Technical Career</h2>
      <p>After graduation, Kedar joined Google as a Software Engineer. He has contributed to key projects including the development of Google Cloud infrastructure components.</p>`,
      `<h2>Technical Innovations</h2>
      <p>Kedar developed an open-source library for distributed computing that has been adopted by several major tech companies and has over 5,000 stars on GitHub.</p>`
    ]
  },
  {
    id: 'iima-1',
    name: 'Vikram Mehta',
    photo: 'https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    college: 'Indian Institute of Management Ahmedabad',
    collegeId: 'iima',
    collegeLogo: '/lovable-uploads/IIMA.png',
    role: 'Investment Banker',
    pdfPages: [
      `<h2>Vikram Mehta</h2>
      <p>Class of 2015</p>
      <p>Vikram graduated from IIM Ahmedabad with specialization in Finance. He was a gold medalist of his batch.</p>`,
      `<h2>Career Path</h2>
      <p>After IIMA, Vikram joined Goldman Sachs and has risen to become a Vice President in the Investment Banking Division.</p>`,
      `<h2>Notable Deals</h2>
      <p>Vikram has worked on several high-profile merger and acquisition deals in the technology sector with a combined value of over $5 billion.</p>`
    ]
  },
  {
    id: 'mdi-1',
    name: 'Neha Sharma',
    photo: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    college: 'Management Development Institute',
    collegeId: 'mdi',
    collegeLogo: '/lovable-uploads/MDI.jpeg',
    role: 'Marketing Director',
    pdfPages: [
      `<h2>Neha Sharma</h2>
      <p>Class of 2016</p>
      <p>Neha graduated from MDI Gurgaon with a focus on Marketing. She was an active participant in various marketing competitions.</p>`,
      `<h2>Professional Growth</h2>
      <p>Neha joined Procter & Gamble after MDI and has progressed to become a Marketing Director for their haircare product line in South Asia.</p>`,
      `<h2>Brand Impact</h2>
      <p>Under Neha's leadership, the haircare division achieved 40% growth in a highly competitive market through innovative digital marketing strategies.</p>`
    ]
  },
  {
    id: 'xlri-1',
    name: 'Rajesh Kumar',
    photo: 'https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    college: 'Xavier School of Management',
    collegeId: 'xlri',
    collegeLogo: '/lovable-uploads/XLRI.jpeg',
    role: 'HR Director',
    pdfPages: [
      `<h2>Rajesh Kumar</h2>
      <p>Class of 2014</p>
      <p>Rajesh specialized in Human Resources at XLRI Jamshedpur and was the coordinator of the HR conclave.</p>`,
      `<h2>Career Highlights</h2>
      <p>Rajesh has worked with companies like Microsoft and Adobe, and is currently the HR Director at Deloitte India.</p>`,
      `<h2>HR Innovations</h2>
      <p>He pioneered an AI-driven recruitment process that reduced hiring time by 60% while improving candidate quality and satisfaction scores.</p>`
    ]
  },
  {
    id: 'iit-1',
    name: 'Arjun Reddy',
    photo: 'https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    college: 'Indian Institute of Technology',
    collegeId: 'iit',
    collegeLogo: '/lovable-uploads/IIT.png',
    role: 'Robotics Engineer',
    pdfPages: [
      `<h2>Arjun Reddy</h2>
      <p>Class of 2019</p>
      <p>Arjun graduated from IIT with a degree in Mechanical Engineering and a minor in Computer Science.</p>`,
      `<h2>Technical Career</h2>
      <p>Arjun works at Boston Dynamics, where he contributes to the development of advanced robotic systems.</p>`,
      `<h2>Research & Innovation</h2>
      <p>His work on adaptive motion algorithms for bipedal robots has been published in leading robotics journals and presented at ICRA.</p>`
    ]
  },
  {
    id: 'bits-1',
    name: 'Preeti Malhotra',
    photo: 'https://images.unsplash.com/photo-1527576539890-dfa815648363?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    college: 'Birla Institute of Technology and Science',
    collegeId: 'bits',
    collegeLogo: '/lovable-uploads/BITS.jpg',
    role: 'Data Scientist',
    pdfPages: [
      `<h2>Preeti Malhotra</h2>
      <p>Class of 2020</p>
      <p>Preeti graduated from BITS Pilani with dual degrees in Computer Science and Mathematics.</p>`,
      `<h2>Professional Path</h2>
      <p>After BITS, Preeti joined Microsoft's AI research team where she works on developing machine learning models for language understanding.</p>`,
      `<h2>Research Contributions</h2>
      <p>Her work on efficient transformer models for low-resource languages has been implemented in Microsoft Translator, benefiting millions of users worldwide.</p>`
    ]
  }
];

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
