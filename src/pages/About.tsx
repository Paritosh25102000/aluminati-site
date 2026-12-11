import React from 'react';
import Navbar from '../components/Navbar';
import SiteFooter from '../components/SiteFooter';

const paragraphs = [
  'Most students step into college not knowing what’s coming.',
  'The internet is noisy. Replete with rehearsed lines and lofty promises, all written to sell well, which hardly help you sail through. Seniors may be keen to help out, but life gets in the way. Advice is invariably rushed. Half-finished. Half-true.',
  'I’ve seen it, lived it, watched others fall into the same trap. You figure out what matters only after it’s too late to make a choice.',
  'So we built Aluminati. A place where people who’ve been there tell it straight. No fluff. No sugarcoating. Real stories. Honest answers. The kind that help you decide if a college feels like home (or doesn’t).',
  'Aluminati won’t sell you a dream. It’ll show you what’s real, and why and how you can still make the most of it rather than make a meal out of it.',
];

const About: React.FC = () => (
  <div className="min-h-screen flex flex-col">
    <Navbar />
    <main className="flex-grow">
      <section className="wrap pt-[clamp(3rem,8vw,6rem)] pb-[clamp(3rem,7vw,5.5rem)]" aria-labelledby="vision-h">
        <h1 id="vision-h" className="label">Vision</h1>
        <div className="prose-ed mt-6">
          <p className="lede fade-in mb-8">It&rsquo;s simple.</p>
          {paragraphs.map((p, i) => (
            <p key={i} className="fade-in" style={{ animationDelay: `${0.15 * (i + 1)}s` }}>{p}</p>
          ))}
        </div>
      </section>
    </main>
    <SiteFooter />
  </div>
);

export default About;
