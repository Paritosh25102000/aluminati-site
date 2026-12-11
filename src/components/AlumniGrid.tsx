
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

// Expanded alumni list with all the new additions
const allAlumni: Alumnus[] = [
  // Existing alumni
  {
    id: 'iimb-1',
    name: 'Akansha Chachra',
    photo: `${import.meta.env.BASE_URL}lovable-uploads/4f42a3e3-c4b2-4284-b3fa-433c7b04bd5d.png`,
    college: 'Indian Institute of Management Bangalore',
    collegeId: 'iimb',
    collegeLogo: `${import.meta.env.BASE_URL}lovable-uploads/IIMB.png`,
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
    photo: `${import.meta.env.BASE_URL}lovable-uploads/ae1f2802-86cc-49c4-be59-15436154809e.png`,
    college: 'Indian Institute of Management Visakhapatnam',
    collegeId: 'iimv',
    collegeLogo: `${import.meta.env.BASE_URL}lovable-uploads/IIMV.png`,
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
    photo: `${import.meta.env.BASE_URL}lovable-uploads/cc0ecc8d-579c-4d8d-a79b-e5f958f80ad4.png`,
    college: 'Indian Institute of Management Lucknow',
    collegeId: 'iiml',
    collegeLogo: `${import.meta.env.BASE_URL}lovable-uploads/IIML.jpeg`,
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
    photo: `${import.meta.env.BASE_URL}lovable-uploads/cff2b7b9-8029-4cb6-9e06-d2abe12e4fa8.png`,
    college: 'Indian Institute of Management Ahmedabad',
    collegeId: 'iima',
    collegeLogo: `${import.meta.env.BASE_URL}lovable-uploads/33a1d3a5-bb6e-41be-9072-475d1eb4b01d.png`,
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
  },
  {
    id: 'mit-wpu-1',
    name: 'Nandini Joshi',
    photo: `${import.meta.env.BASE_URL}lovable-uploads/22ae1ef7-28a9-43ca-9a02-66f56124d5c0.png`,
    college: 'MIT World Peace University',
    collegeId: 'mit-wpu',
    collegeLogo: `${import.meta.env.BASE_URL}lovable-uploads/31c1b677-22fe-42ef-9470-3ef1c2499ded.png`,
    role: 'Consultant Finance Transformation @ Deloitte',
    pdfPages: [
      `<h2>Nandini Joshi</h2>
      <p>MBA Graduate</p>
      <p>Nandini completed her MBA from MIT World Peace University with a specialization in Finance. She was actively involved in finance club activities and case study competitions.</p>`,
      `<h2>Professional Experience</h2>
      <p>Currently working as a Consultant in Finance Transformation at Deloitte, where she helps organizations optimize their financial processes and implement digital solutions.</p>`,
      `<h2>Key Expertise</h2>
      <p>Specializes in financial process optimization, ERP implementations, and digital transformation initiatives in the finance domain.</p>`
    ]
  },
  {
    id: 'iit-madras-1',
    name: 'Siddhi Pitale',
    photo: `${import.meta.env.BASE_URL}lovable-uploads/c61373c0-43e4-4ca8-b69c-aad542c4e42d.png`,
    college: 'Indian Institute of Technology Madras',
    collegeId: 'iit-madras',
    collegeLogo: `${import.meta.env.BASE_URL}lovable-uploads/321ff51e-40af-47d5-aada-528a14860549.png`,
    role: 'Data Science Consultant @ Deloitte',
    pdfPages: [
      `<h2>Siddhi Pitale</h2>
      <p>MSc Mathematics Graduate</p>
      <p>Siddhi completed her MSc in Mathematics from IIT Madras, focusing on statistical modeling and computational mathematics.</p>`,
      `<h2>Career Path</h2>
      <p>Currently working as a Data Science Consultant at Deloitte, applying advanced mathematical concepts to solve complex business problems through data analytics.</p>`,
      `<h2>Technical Skills</h2>
      <p>Expert in machine learning algorithms, statistical analysis, and data visualization. Has worked on predictive modeling projects across various industries.</p>`
    ]
  },
  {
    id: 'iimk-1',
    name: 'Anshu Chowdhary',
    photo: `${import.meta.env.BASE_URL}lovable-uploads/dd3a901a-e978-45ce-b774-2164b5c7cd42.png`,
    college: 'Indian Institute of Management Kozhikode',
    collegeId: 'iimk',
    collegeLogo: `${import.meta.env.BASE_URL}lovable-uploads/7ed903e3-15e4-4868-992f-6ca437694aeb.png`,
    role: 'Product Manager @ HDFC',
    pdfPages: [
      `<h2>Anshu Chowdhary</h2>
      <p>MBA Graduate</p>
      <p>Anshu completed his MBA from IIM Kozhikode with a focus on Product Management and Strategy. He was part of the Product Management Club during his studies.</p>`,
      `<h2>Professional Journey</h2>
      <p>Currently working as a Product Manager at HDFC, where he leads product development initiatives and manages cross-functional teams to deliver innovative financial products.</p>`,
      `<h2>Product Leadership</h2>
      <p>Has successfully launched multiple digital banking products that have significantly improved customer experience and engagement metrics.</p>`
    ]
  },
  {
    id: 'nmims-1',
    name: 'Aditi Banerjee',
    photo: `${import.meta.env.BASE_URL}lovable-uploads/e7b47fd5-761b-4199-aa35-06b7a9fef046.png`,
    college: 'Narsee Monjee Institute of Management Studies',
    collegeId: 'nmims',
    collegeLogo: `${import.meta.env.BASE_URL}lovable-uploads/1308281c-1856-4a18-8eef-a232f3f8d1de.png`,
    role: 'Associate Consultant @ Auronova Consulting',
    pdfPages: [
      `<h2>Aditi Banerjee</h2>
      <p>MSc Statistics Graduate</p>
      <p>Aditi completed her MSc in Statistics from NMIMS, specializing in business analytics and statistical modeling applications.</p>`,
      `<h2>Consulting Career</h2>
      <p>Working as an Associate Consultant at Auronova Consulting, where she provides data-driven insights and strategic recommendations to clients.</p>`,
      `<h2>Analytical Expertise</h2>
      <p>Specializes in market research, consumer behavior analysis, and predictive analytics to help businesses make informed decisions.</p>`
    ]
  },
  {
    id: 'ramjas-1',
    name: 'Vansh Kumar Sharma',
    photo: `${import.meta.env.BASE_URL}lovable-uploads/5c7ad43e-1cb6-41aa-b4a6-18dd205c92fc.png`,
    college: 'Ramjas College, University of Delhi',
    collegeId: 'ramjas',
    collegeLogo: `${import.meta.env.BASE_URL}lovable-uploads/6dd607bb-d181-485d-9834-29a6698b6d3c.png`,
    role: 'Analyst @ AON',
    pdfPages: [
      `<h2>Vansh Kumar Sharma</h2>
      <p>BSc Statistics Graduate</p>
      <p>Vansh completed his BSc in Statistics from Ramjas College, University of Delhi, with a strong foundation in statistical analysis and research methodology.</p>`,
      `<h2>Professional Role</h2>
      <p>Currently working as an Analyst at AON, where he applies statistical methods to assess risks and provide data-driven solutions for insurance and consulting services.</p>`,
      `<h2>Core Competencies</h2>
      <p>Expert in risk analysis, actuarial modeling, and statistical research methodologies applied to the insurance and consulting industry.</p>`
    ]
  },
  {
    id: 'spjimr-1',
    name: 'Prince Bothara',
    photo: `${import.meta.env.BASE_URL}lovable-uploads/9964c1ae-be68-4996-bc64-0320b1b858be.png`,
    college: 'S.P. Jain Institute of Management and Research',
    collegeId: 'spjimr',
    collegeLogo: `${import.meta.env.BASE_URL}lovable-uploads/dff80787-4200-4441-ace0-dd5731cd0a23.png`,
    role: 'Management Trainee @ Godrej Properties',
    pdfPages: [
      `<h2>Prince Bothara</h2>
      <p>MBA Graduate</p>
      <p>Prince completed his MBA from SPJIMR with a focus on Real Estate and Infrastructure Management. He was actively involved in the Real Estate Club.</p>`,
      `<h2>Career Beginning</h2>
      <p>Currently working as a Management Trainee at Godrej Properties, where he is gaining exposure to various aspects of real estate development and property management.</p>`,
      `<h2>Industry Focus</h2>
      <p>Developing expertise in project management, market analysis, and customer relationship management in the real estate sector.</p>`
    ]
  },
  {
    id: 'mdi-1',
    name: 'Mehak Rathi',
    photo: `${import.meta.env.BASE_URL}lovable-uploads/8395b746-c7c4-4b99-8c13-381da818eb8f.png`,
    college: 'Management Development Institute',
    collegeId: 'mdi',
    collegeLogo: `${import.meta.env.BASE_URL}lovable-uploads/MDI.jpeg`,
    role: 'Management Trainee @ Amazon',
    pdfPages: [
      `<h2>Mehak Rathi</h2>
      <p>MBA Graduate</p>
      <p>Mehak completed her MBA from MDI Gurgaon with a specialization in Operations and Supply Chain Management.</p>`,
      `<h2>Amazon Journey</h2>
      <p>Currently working as a Management Trainee at Amazon, where she is involved in optimizing supply chain operations and improving logistics efficiency.</p>`,
      `<h2>Operational Excellence</h2>
      <p>Focused on process improvement, data analysis, and implementing innovative solutions to enhance operational performance.</p>`
    ]
  },
  {
    id: 'nit-surathkal-1',
    name: 'Kedar Joshi',
    photo: `${import.meta.env.BASE_URL}lovable-uploads/f6329f25-1375-41ca-8331-b3e438c41f9f.png`,
    college: 'National Institute of Technology Karnataka',
    collegeId: 'nit-surathkal',
    collegeLogo: `${import.meta.env.BASE_URL}lovable-uploads/NIT.png`,
    role: 'CTO @ Carbine Systems',
    pdfPages: [
      `<h2>Kedar Joshi</h2>
      <p>MSc Physics Graduate</p>
      <p>Kedar completed his MSc in Physics from NIT Surathkal, with a focus on computational physics and technology applications.</p>`,
      `<h2>Leadership Role</h2>
      <p>Currently serving as CTO at Carbine Systems, where he leads the technology strategy and oversees the development of innovative tech solutions.</p>`,
      `<h2>Technical Vision</h2>
      <p>Combines his physics background with technology leadership to drive innovation and implement cutting-edge solutions in the tech industry.</p>`
    ]
  },
  {
    id: 'isb-1',
    name: 'Saksham Bhatia',
    photo: `${import.meta.env.BASE_URL}lovable-uploads/995f43b7-f6ea-4665-9384-96209126f33b.png`,
    college: 'Indian School of Business',
    collegeId: 'isb',
    collegeLogo: `${import.meta.env.BASE_URL}lovable-uploads/dc3aa30f-234f-40f9-999c-44fc35085fef.png`,
    role: 'Consultant @ McKinsey & Company',
    pdfPages: [
      `<h2>Saksham Bhatia</h2>
      <p>MBA Graduate</p>
      <p>Saksham completed his MBA from Indian School of Business with a focus on Strategy and Management Consulting.</p>`,
      `<h2>Consulting Excellence</h2>
      <p>Currently working as a Consultant at McKinsey & Company, where he provides strategic advice to Fortune 500 companies across various industries.</p>`,
      `<h2>Strategic Impact</h2>
      <p>Specializes in business transformation, digital strategy, and operational improvement initiatives for global clients.</p>`
    ]
  },
  {
    id: 'xlri-1',
    name: 'Mansi Tyagi',
    photo: `${import.meta.env.BASE_URL}lovable-uploads/110bca40-f3c3-4aa9-9089-e59c4ad41a1e.png`,
    college: 'Xavier School of Management',
    collegeId: 'xlri',
    collegeLogo: `${import.meta.env.BASE_URL}lovable-uploads/XLRI.jpeg`,
    role: 'Management Trainee @ Deutsche Bank',
    pdfPages: [
      `<h2>Mansi Tyagi</h2>
      <p>MBA Graduate</p>
      <p>Mansi completed her MBA from XLRI Jamshedpur with a specialization in Finance and Banking.</p>`,
      `<h2>Banking Career</h2>
      <p>Currently working as a Management Trainee at Deutsche Bank, where she is developing expertise in investment banking and financial markets.</p>`,
      `<h2>Financial Expertise</h2>
      <p>Focused on building skills in financial analysis, risk management, and client relationship management in the banking sector.</p>`
    ]
  },
  {
    id: 'iisc-1',
    name: 'Rohit Saini',
    photo: `${import.meta.env.BASE_URL}lovable-uploads/d534377b-1cbf-4b7b-a728-216aad678950.png`,
    college: 'Indian Institute of Science',
    collegeId: 'iisc',
    collegeLogo: `${import.meta.env.BASE_URL}lovable-uploads/77138a05-5c94-4364-84cc-881919229d8f.png`,
    role: 'Senior AVP @ Wells Fargo',
    pdfPages: [
      `<h2>Rohit Saini</h2>
      <p>Master's in Management Graduate</p>
      <p>Rohit completed his Master's in Management from the Indian Institute of Science, one of India's premier research institutions.</p>`,
      `<h2>Career Journey</h2>
      <p>Currently working as Senior Assistant Vice President at Wells Fargo, where he leads strategic initiatives and manages high-impact financial projects.</p>`,
      `<h2>Leadership Excellence</h2>
      <p>Rohit has demonstrated exceptional leadership in the financial services sector, driving innovation and managing cross-functional teams to deliver outstanding results.</p>`
    ]
  },
  // New alumni: Abhik Biswas
  {
    id: 'columbia-1',
    name: 'Abhik Biswas',
    photo: `${import.meta.env.BASE_URL}lovable-uploads/4325c344-8dc1-49ad-a543-23d583972d08.png`,
    college: 'Columbia University',
    collegeId: 'columbia',
    collegeLogo: `${import.meta.env.BASE_URL}lovable-uploads/859ba86b-a26d-4c6c-a32b-cd8bb46cac73.png`,
    role: 'Senior Data Scientist @ Prudential Financial',
    pdfPages: [
      `<h2>Abhik Biswas</h2>
      <p>MS in Data Science Graduate</p>
      <p>Abhik completed his MS in Data Science from Columbia University, focusing on advanced machine learning and statistical modeling techniques.</p>`,
      `<h2>Professional Journey</h2>
      <p>Currently working as Senior Data Scientist at Prudential Financial, where he leads data-driven initiatives and develops predictive models for risk assessment and customer analytics.</p>`,
      `<h2>Technical Expertise</h2>
      <p>Abhik specializes in deep learning, natural language processing, and big data analytics, contributing to innovative solutions in the financial services industry.</p>`
    ]
  }
];

const AlumniGrid: React.FC = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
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
