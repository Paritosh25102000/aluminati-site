
import React from "react";
import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "../components/Navbar";
import SiteFooter from "../components/SiteFooter";

const NotFound: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow wrap pt-[clamp(3rem,8vw,6rem)] pb-16">
        <p className="label">404</p>
        <h1 className="mt-3 text-[clamp(2.6rem,6vw,4.5rem)] leading-[1.05]">This page doesn&rsquo;t exist.</h1>
        <p className="mt-6"><Link to="/" className="ln-strong">Back to the alumni stories</Link></p>
      </main>
      <SiteFooter />
    </div>
  );
};

export default NotFound;
