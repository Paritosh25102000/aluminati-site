import React, { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import RecommendAlumModal from './RecommendAlumModal';

const useTheme = () => {
  const [light, setLight] = useState(() => document.documentElement.dataset.theme === 'light');
  useEffect(() => {
    const root = document.documentElement;
    if (light) root.dataset.theme = 'light';
    else delete root.dataset.theme;
    try { localStorage.setItem('theme', light ? 'light' : 'dark'); } catch { /* storage blocked */ }
  }, [light]);
  return [light, () => setLight((v) => !v)] as const;
};

const navLink = ({ isActive }: { isActive: boolean }) =>
  `font-sans text-sm no-underline transition-colors hover:text-[color:var(--brand)] ${isActive ? 'underline underline-offset-[.3em]' : ''}`;

const Navbar: React.FC = () => {
  const [isRecommendModalOpen, setIsRecommendModalOpen] = useState(false);
  const [light, toggle] = useTheme();
  const label = light ? 'Switch to dark mode' : 'Switch to light mode';

  return (
    <>
      <header className="wrap flex items-baseline justify-between gap-6 py-6 border-b hairline">
        <Link to="/" className="text-xl no-underline hover:text-[color:var(--brand)] transition-colors">Aluminati</Link>
        <nav aria-label="Primary">
          <ul className="flex flex-wrap items-center justify-end gap-x-5 gap-y-2 sm:gap-x-8">
            <li><NavLink to="/" end className={navLink}>Explore</NavLink></li>
            <li><NavLink to="/about" className={navLink}>Vision</NavLink></li>
            <li>
              <button type="button" onClick={() => setIsRecommendModalOpen(true)} className="font-sans text-sm transition-colors hover:text-[color:var(--brand)]">
                Recommend an alum
              </button>
            </li>
            <li>
              <button type="button" onClick={toggle} aria-label={label} title={label} className="inline-flex p-1 -m-1 transition-colors hover:text-[color:var(--brand)]">
                {light ? (
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" /></svg>
                ) : (
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" /></svg>
                )}
              </button>
            </li>
          </ul>
        </nav>
      </header>

      <RecommendAlumModal
        isOpen={isRecommendModalOpen}
        onClose={() => setIsRecommendModalOpen(false)}
      />
    </>
  );
};

export default Navbar;
