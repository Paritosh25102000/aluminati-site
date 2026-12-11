import React from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import AlumniCard from '../components/AlumniCard';
import { ArrowLeft } from 'lucide-react';

// Import college data
interface College {
  id: string;
  name: string;
  logo: string;
  shortName: string;
  description: string;
  established: string;
  location: string;
  website: string;
  alumni: Alumnus[];
}

interface Alumnus {
  id: string;
  name: string;
  photo: string;
  role: string;
  pdfPages: string[];
}

// College data
const colleges: College[] = [
  {
    id: 'iimb',
    name: 'Indian Institute of Management Bangalore',
    logo: `${import.meta.env.BASE_URL}lovable-uploads/IIMB.png`,
    shortName: 'IIMB',
    description: 'IIM Bangalore is a public business school located in Bangalore, Karnataka, India. Founded in 1973, it is the third IIM to be established, after IIM Calcutta and IIM Ahmedabad.',
    established: '1973',
    location: 'Bangalore, Karnataka',
    website: 'https://www.iimb.ac.in/',
    alumni: [
      {
        id: 'iimb-1',
        name: 'Akansha Chachra',
        photo: `${import.meta.env.BASE_URL}lovable-uploads/4f42a3e3-c4b2-4284-b3fa-433c7b04bd5d.png`,
        role: 'Management Trainee @ HUL',
        pdfPages: [
          // We'll replace these with actual images in the AlumniCard component
          `${import.meta.env.BASE_URL}lovable-uploads/969a824c-fb60-4498-9393-beb78f181d77.png`,
          `${import.meta.env.BASE_URL}lovable-uploads/a7613b92-49dc-4746-a16a-dcad5692b787.png`,
          `${import.meta.env.BASE_URL}lovable-uploads/829d5e66-5ccd-4a9a-8637-1dbdb604e7f1.png`
        ]
      }
    ]
  },
  {
    id: 'iimv',
    name: 'Indian Institute of Management Visakhapatnam',
    logo: `${import.meta.env.BASE_URL}lovable-uploads/IIMV.png`,
    shortName: 'IIMV',
    description: 'IIM Visakhapatnam is a public business school located in Visakhapatnam, Andhra Pradesh, India. It was established in 2015 as one of the six new IIMs announced under the Union Budget of India.',
    established: '2015',
    location: 'Visakhapatnam, Andhra Pradesh',
    website: 'https://www.iimv.ac.in/',
    alumni: [
      {
        id: 'iimv-1',
        name: 'Tamanna Mankotia',
        photo: `${import.meta.env.BASE_URL}lovable-uploads/ae1f2802-86cc-49c4-be59-15436154809e.png`,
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
      }
    ]
  },
  {
    id: 'iiml',
    name: 'Indian Institute of Management Lucknow',
    logo: `${import.meta.env.BASE_URL}lovable-uploads/IIML.jpeg`,
    shortName: 'IIML',
    description: 'IIM Lucknow is a public business school located in Lucknow, Uttar Pradesh, India. It was established in 1984 as the fourth IIM.',
    established: '1984',
    location: 'Lucknow, Uttar Pradesh',
    website: 'https://www.iiml.ac.in/',
    alumni: [
      {
        id: 'iiml-1',
        name: 'Tanya Bahl',
        photo: `${import.meta.env.BASE_URL}lovable-uploads/cc0ecc8d-579c-4d8d-a79b-e5f958f80ad4.png`,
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
      }
    ]
  },
  {
    id: 'iima',
    name: 'Indian Institute of Management Ahmedabad',
    logo: `${import.meta.env.BASE_URL}lovable-uploads/33a1d3a5-bb6e-41be-9072-475d1eb4b01d.png`,
    shortName: 'IIMA',
    description: 'IIM Ahmedabad is a public business school located in Ahmedabad, Gujarat, India. It was the second IIM to be established, after IIM Calcutta.',
    established: '1961',
    location: 'Ahmedabad, Gujarat',
    website: 'https://www.iima.ac.in/',
    alumni: [
      {
        id: 'iima-1',
        name: 'Kislaya',
        photo: `${import.meta.env.BASE_URL}lovable-uploads/cff2b7b9-8029-4cb6-9e06-d2abe12e4fa8.png`,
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
    ]
  },
  {
    id: 'spjimr',
    name: 'S.P. Jain Institute of Management and Research',
    logo: `${import.meta.env.BASE_URL}lovable-uploads/SPJIMR.jpg`,
    shortName: 'SPJIMR',
    description: 'SPJIMR is a private business school located in Mumbai, Maharashtra, India. It was established in 1981 and is consistently ranked among the top business schools in India.',
    established: '1981',
    location: 'Mumbai, Maharashtra',
    website: 'https://www.spjimr.org/',
    alumni: [
      {
        id: 'spjimr-1',
        name: 'Prince Bothara',
        photo: 'https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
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
      }
    ]
  },
  {
    id: 'nit',
    name: 'National Institute of Technology',
    logo: `${import.meta.env.BASE_URL}lovable-uploads/NIT.png`,
    shortName: 'NIT',
    description: 'NITs are a group of public engineering institutes in India. There are 31 NITs in India, and they are recognized as Institutes of National Importance.',
    established: 'Varies by NIT',
    location: 'Various locations across India',
    website: 'https://www.nits.ac.in/',
    alumni: [
      {
        id: 'nit-1',
        name: 'Kedar Joshi',
        photo: 'https://images.unsplash.com/photo-1452960962994-acf4fd70b632?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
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
      }
    ]
  },
  {
    id: 'mdi',
    name: 'Management Development Institute',
    logo: `${import.meta.env.BASE_URL}lovable-uploads/MDI.jpeg`,
    shortName: 'MDI',
    description: 'MDI Gurgaon is a private business school located in Gurgaon, Haryana, India. Established in 1973, it is one of the top-ranked business schools in India.',
    established: '1973',
    location: 'Gurgaon, Haryana',
    website: 'https://www.mdi.ac.in/',
    alumni: [
      {
        id: 'mdi-1',
        name: 'Neha Sharma',
        photo: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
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
  {
    id: 'xlri',
    name: 'Xavier School of Management',
    logo: `${import.meta.env.BASE_URL}lovable-uploads/XLRI.jpeg`,
    shortName: 'XLRI',
    description: 'XLRI Jamshedpur is a private business school located in Jamshedpur, Jharkhand, India. It was founded in 1949 and is the oldest business school in India.',
    established: '1949',
    location: 'Jamshedpur, Jharkhand',
    website: 'https://xlri.ac.in/',
    alumni: [
      {
        id: 'xlri-1',
        name: 'Rajesh Kumar',
        photo: 'https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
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
  {
    id: 'iit',
    name: 'Indian Institute of Technology',
    logo: `${import.meta.env.BASE_URL}lovable-uploads/IIT.png`,
    shortName: 'IIT',
    description: 'IITs are a group of autonomous public engineering institutes in India. There are 23 IITs in India, and they are recognized as Institutes of National Importance.',
    established: 'Varies by IIT',
    location: 'Various locations across India',
    website: 'https://www.iitsystem.ac.in/',
    alumni: [
      {
        id: 'iit-1',
        name: 'Arjun Reddy',
        photo: 'https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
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
  {
    id: 'bits',
    name: 'Birla Institute of Technology and Science',
    logo: `${import.meta.env.BASE_URL}lovable-uploads/BITS.jpg`,
    shortName: 'BITS',
    description: 'BITS Pilani is a private engineering and research institute in India. It has campuses in Pilani, Goa, and Hyderabad.',
    established: '1964',
    location: 'Pilani, Rajasthan',
    website: 'https://www.bits-pilani.ac.in/',
    alumni: [
      {
        id: 'bits-1',
        name: 'Preeti Malhotra',
        photo: 'https://images.unsplash.com/photo-1527576539890-dfa815648363?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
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
];

const College: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const collegeInfo = colleges.find(college => college.id === id);

  if (!collegeInfo) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="container-custom flex-grow flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-serif mb-6">College Not Found</h1>
            <p className="mb-8">Sorry, we couldn't find the college you're looking for.</p>
            <Link to="/" className="inline-flex items-center text-primary hover:underline">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <div className="container-custom flex-grow">
        <div className="py-16">
          <Link to="/" className="inline-flex items-center text-primary hover:underline mb-8">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Link>
          
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6 mb-12">
            <div className="w-20 h-20 bg-white rounded-full p-2 shadow-sm flex items-center justify-center">
              <img 
                src={collegeInfo.logo} 
                alt={`${collegeInfo.name} Logo`} 
                className="max-w-full max-h-full object-contain"
              />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-serif">{collegeInfo.name}</h1>
              <p className="text-gray-600 mt-2">{collegeInfo.location}</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
            <div>
              <h2 className="text-2xl font-serif mb-4">About</h2>
              <p className="text-gray-700 mb-6">{collegeInfo.description}</p>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Established</h3>
                  <p>{collegeInfo.established}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Website</h3>
                  <a 
                    href={collegeInfo.website} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    Visit Website
                  </a>
                </div>
              </div>
            </div>
          </div>
          
          <h2 className="text-2xl font-serif mb-8">Notable Alumni</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {collegeInfo.alumni.map(alum => (
              <AlumniCard 
                key={alum.id}
                id={alum.id}
                name={alum.name}
                photo={alum.photo}
                college={collegeInfo.name}
                collegeLogo={collegeInfo.logo}
                collegeShortName={id?.toUpperCase() || ''}
                role={alum.role}
                pdfPages={alum.pdfPages}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default College;
