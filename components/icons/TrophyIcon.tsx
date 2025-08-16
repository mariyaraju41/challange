import React from 'react';

const TrophyIcon: React.FC<{ className?: string }> = ({ className = "h-8 w-8" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 19V6l3-3 3 3v13m-6 0h6m4-11h-2a2 2 0 00-2 2v2a2 2 0 002 2h2m-12-6h2a2 2 0 012 2v2a2 2 0 01-2 2H5" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 21h14" />
  </svg>
);

export default TrophyIcon;