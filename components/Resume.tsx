
import React from 'react';
import DownloadIcon from './icons/DownloadIcon';

const Resume: React.FC = () => {
  const resumeDownloadUrl = 'https://drive.google.com/uc?export=download&id=1IlCpK2nxZoVg3dv80-EZ6WVwYGPYPek4';
  const resumeEmbedUrl = 'https://drive.google.com/file/d/1IlCpK2nxZoVg3dv80-EZ6WVwYGPYPek4/preview';

  return (
    <section id="resume" className="py-20 text-center">
      <h2 className="text-4xl font-bold text-white mb-8">My Resume</h2>
      <p className="text-slate-400 mb-8 max-w-2xl mx-auto">
        Here you can view my resume directly on the page or download a copy for your convenience.
      </p>
      <a
        href={resumeDownloadUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 bg-cyan-500 text-white font-bold py-3 px-8 rounded-full hover:bg-cyan-600 transition-transform duration-300 transform hover:scale-105 mb-12"
      >
        <DownloadIcon />
        Download Resume
      </a>
      <div className="w-full max-w-4xl mx-auto h-[70vh] rounded-lg overflow-hidden shadow-2xl bg-slate-800">
        <iframe
          src={resumeEmbedUrl}
          className="w-full h-full border-0"
          title="Sree Lakshmi Pullagura Resume"
          allow="fullscreen"
        ></iframe>
      </div>
    </section>
  );
};

export default Resume;
