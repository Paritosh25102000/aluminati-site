import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import AlumniGrid from '../components/AlumniGrid';
import SiteFooter from '../components/SiteFooter';

const Index: React.FC = () => (
  <div className="min-h-screen flex flex-col">
    <Navbar />

    <main className="flex-grow">
      <section className="wrap pt-[clamp(3rem,8vw,6rem)] pb-[clamp(3rem,7vw,5rem)]" aria-labelledby="hero-title">
        <p className="label">Real stories from real alumni</p>
        <h1 id="hero-title" className="mt-3 text-[clamp(3rem,8vw,6rem)] leading-[1.02] tracking-[-0.02em]">
          Uncover the Aluminati.
        </h1>
        <div className="prose-ed mt-8">
          <p className="lede">Choose your college. Discover the legends.</p>
          <p className="mt-5">
            People who&rsquo;ve been there tell it straight. No fluff, no sugarcoating: honest answers that help you decide
            if a college feels like home. Read <Link to="/about" className="ln-strong">why we built Aluminati</Link>, or
            open any story below.
          </p>
        </div>
      </section>

      <section className="wrap section" aria-labelledby="series-h">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-8">
          <h2 id="series-h" className="label">Alum in Focus series</h2>
          <p className="meta">16 alumni · select a card to read their story</p>
        </div>
        <AlumniGrid />
      </section>
    </main>

    <SiteFooter />
  </div>
);

export default Index;
