
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import AlumniCard from '../components/AlumniCard';

// Mock data - in a real app this would come from an API or database
const collegeData = {
  harvard: {
    name: 'Harvard University',
    alumni: [
      {
        id: 'harvard-1',
        name: 'Alexandra Wells',
        photo: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        college: 'Harvard',
        role: 'Investment Banker',
        pdfPages: [
          `<h2>Alexandra Wells</h2>
          <p>Class of 2018</p>
          <p>Alexandra graduated with honors from Harvard Business School. During her time at Harvard, she was the president of the Finance Club and interned at Goldman Sachs.</p>`,
          `<h2>Career Trajectory</h2>
          <p>After graduation, Alexandra joined Morgan Stanley as an Investment Banking Analyst. Within three years, she was promoted to Associate and now manages a team of analysts.</p>`,
          `<h2>Key Achievements</h2>
          <ul>
            <li>Helped secure over $2 billion in deals</li>
            <li>Named "Rising Star" by Financial Times in 2021</li>
            <li>Mentors 5 junior analysts annually</li>
          </ul>`
        ]
      },
      {
        id: 'harvard-2',
        name: 'Marcus Chen',
        photo: 'https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        college: 'Harvard',
        role: 'Tech Entrepreneur',
        pdfPages: [
          `<h2>Marcus Chen</h2>
          <p>Class of 2015</p>
          <p>Marcus studied Computer Science at Harvard. He was known for creating apps that gained popularity across campus.</p>`,
          `<h2>Entrepreneurial Journey</h2>
          <p>After Harvard, Marcus founded CloudSync, a data synchronization platform that was acquired by Microsoft for $50 million in 2020.</p>`,
          `<h2>Innovation Philosophy</h2>
          <p>"Build products that solve real problems, not ones that sound impressive at dinner parties." This approach has guided his successful exits from three tech startups.</p>`
        ]
      },
      {
        id: 'harvard-3',
        name: 'Sophia Rodriguez',
        photo: 'https://images.unsplash.com/photo-1527576539890-dfa815648363?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        college: 'Harvard',
        role: 'Public Policy Director',
        pdfPages: [
          `<h2>Sophia Rodriguez</h2>
          <p>Class of 2012</p>
          <p>Sophia studied Government and Economics at Harvard, where she led the Model UN team to international championships.</p>`,
          `<h2>Public Service</h2>
          <p>After graduation, Sophia worked on Capitol Hill as a legislative aide before joining the Department of State. She now serves as the Director of Public Policy at a leading think tank.</p>`,
          `<h2>Research Focus</h2>
          <p>Sophia's research on economic policy in developing nations has influenced international aid programs and been cited in UN publications.</p>`
        ]
      },
      {
        id: 'harvard-4',
        name: 'James Wilson',
        photo: 'https://images.unsplash.com/photo-1452960962994-acf4fd70b632?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        college: 'Harvard',
        role: 'Neurosurgeon',
        pdfPages: [
          `<h2>James Wilson</h2>
          <p>Class of 2008</p>
          <p>James graduated from Harvard Medical School with distinction. His research on neural pathways earned him the Richman Fellowship.</p>`,
          `<h2>Medical Career</h2>
          <p>Dr. Wilson completed his residency at Johns Hopkins before joining Massachusetts General Hospital, where he specializes in pediatric neurosurgery.</p>`,
          `<h2>Medical Innovations</h2>
          <p>James developed a minimally invasive technique for treating intracranial pressure in children that has reduced recovery time by 40% and is now used in hospitals worldwide.</p>`
        ]
      }
    ]
  },
  iiml: {
    name: 'Indian Institute of Management Lucknow',
    alumni: [
      {
        id: 'iiml-1',
        name: 'Rajiv Mehta',
        photo: 'https://images.unsplash.com/photo-1527576539890-dfa815648363?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        college: 'IIML',
        role: 'Management Trainee',
        pdfPages: [
          `<h2>Rajiv Mehta</h2>
          <p>Class of 2022</p>
          <p>Rajiv graduated from IIM Lucknow with a specialization in Marketing and Finance. He was an active member of the Marketing Club.</p>`,
          `<h2>Professional Journey</h2>
          <p>After graduation, Rajiv joined Hindustan Unilever as a Management Trainee. He has been working on strategic brand initiatives across multiple product categories.</p>`,
          `<h2>Notable Projects</h2>
          <p>Rajiv led a successful market penetration strategy for rural India, increasing product adoption by 27% in targeted regions within six months.</p>`
        ]
      },
      {
        id: 'iiml-2',
        name: 'Priya Sharma',
        photo: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        college: 'IIML',
        role: 'Investment Analyst',
        pdfPages: [
          `<h2>Priya Sharma</h2>
          <p>Class of 2019</p>
          <p>Priya was a gold medalist at IIM Lucknow, specializing in Finance. She represented the institute in multiple case competitions.</p>`,
          `<h2>Career Path</h2>
          <p>Priya joined Goldman Sachs after graduation and has quickly risen to become an Investment Analyst focusing on emerging markets.</p>`,
          `<h2>Investment Philosophy</h2>
          <p>"Look beyond the numbers and understand the narrative behind each business." This approach has helped her identify several high-growth opportunities before they became mainstream.</p>`
        ]
      }
    ]
  },
  // Add more colleges as needed
};

const College: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const collegeInfo = collegeData[id as keyof typeof collegeData];
  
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
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif mt-6">{collegeInfo.name}</h1>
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
