import React from 'react';

const SiteFooter: React.FC = () => (
  <footer className="wrap flex flex-wrap justify-between gap-x-8 gap-y-2 pt-8 pb-12 border-t hairline meta">
    <p>© {new Date().getFullYear()} Aluminati.</p>
    <p>
      Built by <a className="ln" href="https://paritosh25102000.github.io" target="_blank" rel="noopener noreferrer">Paritosh Raikar</a>.
    </p>
  </footer>
);

export default SiteFooter;
