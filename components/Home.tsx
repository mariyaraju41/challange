import React from 'react';

const Home: React.FC = () => {

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, selector: string) => {
    e.preventDefault();
    const targetElement = document.querySelector(selector);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center text-center">
      <div className="space-y-6 animate-fade-in-up">
        <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter">
          SREE LAKSHMI PULLAGURA
        </h1>
        <p className="text-xl md:text-2xl text-cyan-400 font-medium">
          Cloud & DevOps Engineer
        </p>
        <p className="max-w-3xl mx-auto text-slate-400">
          Enthusiastic and meticulous fresher, eager to contribute to operational excellence and infrastructure optimization. Committed to learning and applying new technologies to support seamless and reliable service delivery.
        </p>
        <a 
          href="#contact"
          onClick={(e) => handleScrollTo(e, '#contact')}
          className="inline-block bg-cyan-500 text-white font-bold py-3 px-8 rounded-full hover:bg-cyan-600 transition-transform duration-300 transform hover:scale-105 cursor-pointer"
        >
          Get In Touch
        </a>
      </div>
    </section>
  );
};

export default Home;