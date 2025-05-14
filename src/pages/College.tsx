
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import AlumniCard from '../components/AlumniCard';

// Define the types for our data structure
interface Alumnus {
  id: string;
  name: string;
  photo: string;
  college: string;
  role: string;
  pdfPages: string[];
}

interface College {
  name: string;
  logo: string; // Make logo required for all colleges
  alumni: Alumnus[];
}

type CollegeData = {
  [key: string]: College;
};

// Mock data - in a real app this would come from an API or database
const collegeData: CollegeData = {
  iimb: {
    name: 'Indian Institute of Management Bangalore',
    logo: '/lovable-uploads/IIMB.png',
    alumni: [
      {
        id: 'iimb-1',
        name: 'Akansha Chachra',
        photo: '/lovable-uploads/dc0a9b09-2543-47f8-9493-9707ac8855bb.png',
        college: 'IIMB',
        role: 'Product Manager',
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
    ]
  },
  iimv: {
    name: 'Indian Institute of Management Visakhapatnam',
    logo: '/lovable-uploads/IIMV.png',
    alumni: [
      {
        id: 'iimv-1',
        name: 'Tammanna Mankotia',
        photo: '/lovable-uploads/fd250d36-121a-419a-a774-178a22bf836b.png',
        college: 'IIMV',
        role: 'Strategy Consultant',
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
    ]
  },
  iiml: {
    name: 'Indian Institute of Management Lucknow',
    logo: '/lovable-uploads/IIML.jpeg',
    alumni: [
      {
        id: 'iiml-1',
        name: 'Tanya Bahl',
        photo: '/lovable-uploads/b8d600e3-e7fa-422d-bc8b-ee96ec6ffe8a.png',
        college: 'IIML',
        role: 'Management Trainee',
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
    ]
  },
  spjimr: {
    name: 'S.P. Jain Institute of Management and Research',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a1/SPJIMR_Logo.jpeg',
    alumni: [
      {
        id: 'spjimr-1',
        name: 'Prince Bothara',
        photo: 'https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        college: 'SPJIMR',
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
    ]
  },
  nit: {
    name: 'National Institute of Technology',
    logo: 'https://upload.wikimedia.org/wikipedia/en/f/f9/NIT_Trichy_logo.png',
    alumni: [
      {
        id: 'nit-1',
        name: 'Kedar Joshi',
        photo: 'https://images.unsplash.com/photo-1452960962994-acf4fd70b632?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        college: 'NIT',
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
    ]
  },
  iima: {
    name: 'Indian Institute of Management Ahmedabad',
    logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/e/e3/IIM_Ahmedabad_Logo.svg/1200px-IIM_Ahmedabad_Logo.svg.png',
    alumni: [
      {
        id: 'iima-1',
        name: 'Vikram Mehta',
        photo: 'https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        college: 'IIMA',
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
      }
    ]
  },
  mdi: {
    name: 'Management Development Institute',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/MDI_logo.png/1200px-MDI_logo.png',
    alumni: [
      {
        id: 'mdi-1',
        name: 'Neha Sharma',
        photo: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        college: 'MDI',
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
      }
    ]
  },
  xlri: {
    name: 'Xavier School of Management',
    logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/5/56/XLRI_logo.jpg/220px-XLRI_logo.jpg',
    alumni: [
      {
        id: 'xlri-1',
        name: 'Rajesh Kumar',
        photo: 'https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        college: 'XLRI',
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
      }
    ]
  },
  iit: {
    name: 'Indian Institute of Technology',
    logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/f/fd/Indian_Institute_of_Technology_Delhi_Logo.svg/1200px-Indian_Institute_of_Technology_Delhi_Logo.svg.png',
    alumni: [
      {
        id: 'iit-1',
        name: 'Arjun Reddy',
        photo: 'https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        college: 'IIT',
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
      }
    ]
  },
  bits: {
    name: 'Birla Institute of Technology and Science',
    logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/d/d3/BITS_Pilani-Logo.svg/1200px-BITS_Pilani-Logo.svg.png',
    alumni: [
      {
        id: 'bits-1',
        name: 'Preeti Malhotra',
        photo: 'https://images.unsplash.com/photo-1527576539890-dfa815648363?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        college: 'BITS',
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
    ]
  }
};

const College: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const collegeInfo = id ? collegeData[id] : undefined;
  
  if (!collegeInfo) {
    return (
      <div>
        <Navbar />
        <div className="container-custom py-16">
          <h1 className="text-3xl font-serif mb-8">College not found</h1>
          <Link to="/" className="underline">Return to homepage</Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Navbar />
      
      <div className="container-custom py-16">
        <div className="border-b border-gray-200 pb-8 mb-12">
          <Link to="/" className="text-sm uppercase tracking-wider mb-4 inline-block">← Back to colleges</Link>
          <div className="flex items-center gap-6 mt-6">
            {collegeInfo.logo && (
              <div className="w-24 h-24 flex items-center justify-center">
                <img 
                  src={collegeInfo.logo} 
                  alt={`${collegeInfo.name} Logo`} 
                  className="max-w-full max-h-full object-contain grayscale"
                />
              </div>
            )}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif">{collegeInfo.name}</h1>
          </div>
          <p className="text-gray-500 mt-4 text-lg max-w-2xl">
            Discover the extraordinary alumni who have shaped industries and created lasting impact.
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {collegeInfo.alumni.map((alum) => (
            <AlumniCard 
              key={alum.id}
              id={alum.id}
              name={alum.name}
              photo={alum.photo}
              college={collegeInfo.name}
              role={alum.role}
              pdfPages={alum.pdfPages}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default College;
