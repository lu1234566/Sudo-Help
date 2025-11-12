import React from 'react';

export const GlossaryIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
        <path d="M5.5 16.5A1.5 1.5 0 014 15V5a1.5 1.5 0 011.5-1.5h9A1.5 1.5 0 0116 5v10a1.5 1.5 0 01-1.5 1.5h-9zM9 5a.75.75 0 00-1.5 0v1.5a.75.75 0 001.5 0V5z" />
        <path d="M10.838 8.018a.75.75 0 00-1.06-1.06L5.53 11.207a.75.75 0 001.06 1.06l4.249-4.25z" />
        <path d="M13.56 6.94a.75.75 0 00-1.06 1.06l-4.25 4.25a.75.75 0 001.06 1.06l4.25-4.25a.75.75 0 00-1.06-1.06z" />
    </svg>
);
