
export interface Alumnus {
  id: string;
  name: string;
  photo: string;
  college: string;
  collegeId: string;
  collegeLogo: string;
  role: string;
  pdfPages: string[];
}

export const allAlumni: Alumnus[] = [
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
  },
  {
    id: 'mit-wpu-1',
    name: 'Nandini Joshi',
    photo: '/lovable-uploads/c993a1f9-3284-44f3-b0c2-93f9c5c0969b.png',
    college: 'MIT World Peace University',
    collegeId: 'mit-wpu',
    collegeLogo: '/lovable-uploads/e117374f-50eb-47cb-89bd-6d722aa7f84c.png',
    role: 'Consultant Finance Transformation @ Deloitte',
    pdfPages: [
      `<h2>One Thing You'd Tell a Nervous Incoming Student @ MIT WPU</h2>
      <p>Feeling nervous means you're stepping into something meaningful. I was the same: unsure, overwhelmed, and constantly questioning if I was doing enough. But I learned that success isn't about having it all figured out; it's about being open, curious, and ready to grow. Say yes to opportunities, even if you're unsure. Start small, but show up. Speak up. The person you become here will surprise you in the best ways. Success isn't luck: it's mindset, effort, and belief. Manifest. Prepare. Conquer.</p>`,
      `<h2>One Unconventional Decision You Made During Your MBA That Paid Off</h2>
      <p>Choosing to work on a government-patented hackathon project while pursuing a dual specialization in Business Analytics and Finance was an unconventional move. While most focused solely on academics and placements, I applied my learning in a high-impact, real-world setting. Winning that hackathon didn't just boost my confidence, it laid the groundwork for my future in finance transformation. It showed me how ideas become outcomes, and how stepping off the beaten path often brings the greatest growth.</p>`,
      `<h2>What's One Misconception People Have About MIT WPU, and What's the Reality?</h2>
      <p>Many think MIT-WPU is just about structured academics and placements. In reality, it offers far more if you take the initiative. I was encouraged to enter national competitions, lead cross-functional projects, and apply learning to real challenges. The faculty was supportive, and the environment pushed me to grow beyond the classroom. MIT became a launchpad for both personal and professional development. The opportunities are there, you just have to chase them!</p>`
    ]
  },
  {
    id: 'iit-madras-1',
    name: 'Siddhi Pitale',
    photo: '/lovable-uploads/0f971500-1162-4139-8b94-4fcd5dd51c9a.png',
    college: 'Indian Institute of Technology Madras',
    collegeId: 'iit-madras',
    collegeLogo: '/lovable-uploads/6b3934f1-8259-45ea-8625-acf157655a23.png',
    role: 'Data Science Consultant @ Deloitte',
    pdfPages: [
      `<h2>One Thing You'd Tell a Nervous Incoming Student @ IIT-M</h2>
      <p>While starting out, you might feel overwhelmed and pick a niche without knowing what else is out there. But I think 'breadth, not depth' is crucial when you're starting out in IITM. Explore as much as you possibly can—the resources are endless, there is a sea of brilliant minds within arm's reach. And don't forget to take a minute every once in a while to appreciate it all, I know I miss that place more than anything.</p>`,
      `<h2>One Thing You Wish You Knew Before Joining IIT-M</h2>
      <p>Have a serious hobby. It might seem silly, but at a place like IIT-M where the academic pressure is high, you need something to keep you going. Pick up that guitar, start running again, it could be anything. I'm sure you'll find a club for it too. It helps to know people outside of your academic circle, you might end up collaborating on something later—who knows.</p>`,
      `<h2>Favourite Memory During Your Time There & Any Go-To Spots That You Miss?</h2>
      <p>My favourite spot was definitely the Open Air Theatre. The concerts were brilliant, but I still remember one night when my friends and I went to watch 'Bullet Train' on a whim (for 30 rupees a ticket, by the way) and it started raining. We sat there with our leaky umbrellas and watched the whole movie. I can still feel the raindrops on the edge of my sleeve. I don't think I'll ever forget that night.</p>
      <p>Cycling around the campus late at night with friends was one of my favourite things to do too.</p>`
    ]
  },
  {
    id: 'iimk-1',
    name: 'Anshu Chowdhary',
    photo: '/lovable-uploads/0a9f0c46-f7f1-43a3-8423-88208faaf76a.png',
    college: 'Indian Institute of Management Kozhikode',
    collegeId: 'iimk',
    collegeLogo: '/lovable-uploads/ce324cd5-6f1b-48b5-a810-af990c4cebdb.png',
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
    photo: '/lovable-uploads/17281b13-8b01-4b19-b8a4-e7a647205fb9.png',
    college: 'Narsee Monjee Institute of Management Studies',
    collegeId: 'nmims',
    collegeLogo: '/lovable-uploads/50a00813-1ed5-43a7-8d09-997f1b31dbf4.png',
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
  }
];
