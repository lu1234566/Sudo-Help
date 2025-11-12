import React from 'react';

export const ChartLineIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
        <path d="M2 3a1 1 0 00-2 0v14a1 1 0 001 1h16a1 1 0 001-1V3a1 1 0 00-1-1H3a1 1 0 00-1 1z" />
        <path fillRule="evenodd" d="M3 6.75A.75.75 0 013.75 6h2.5a.75.75 0 010 1.5h-2.5A.75.75 0 013 6.75zm0 3.5A.75.75 0 013.75 10h2.5a.75.75 0 010 1.5h-2.5A.75.75 0 013 10.25zm0 3.5A.75.75 0 013.75 13h2.5a.75.75 0 010 1.5h-2.5A.75.75 0 013 13.75z" clipRule="evenodd" />
        <path d="M7.456 8.168a.75.75 0 011.028-.092l3 2.5a.75.75 0 01-.968 1.144l-2.58-2.15-1.956 2.444a.75.75 0 11-1.18-.944l2.656-3.32z" />
    </svg>
);
