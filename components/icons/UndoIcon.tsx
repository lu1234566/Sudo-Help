import React from 'react';

export const UndoIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
        <path fillRule="evenodd" d="M7.75 2.5a.75.75 0 00-1.5 0V3.42A8.001 8.001 0 002.05 11.5a.75.75 0 001.5 0 6.5 6.5 0 1111.45 2.25.75.75 0 00-1.06-1.06A8.002 8.002 0 007.75 3.42V2.5z" clipRule="evenodd" />
        <path d="M6.635 6.007a.75.75 0 01.75-.75h2.463a.75.75 0 01.65 1.125l-2.463 4.5a.75.75 0 01-1.3-.65l2.155-3.95H7.385a.75.75 0 01-.75-.75z" />
    </svg>
);