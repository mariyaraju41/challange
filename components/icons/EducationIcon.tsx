import React from 'react';

const EducationIcon: React.FC<{ className?: string }> = ({ className = "h-8 w-8" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 14v6m-6-3h12M4 8l8-4 8 4-8 4-8-4z" />
        <path d="M4 8v6c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8" />
    </svg>
);

export default EducationIcon;