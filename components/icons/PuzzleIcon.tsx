import React from 'react';

export const PuzzleIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
        <path fillRule="evenodd" d="M17.5 7.5a.5.5 0 00-1 0V9a.5.5 0 01-.5.5h-1.5a.5.5 0 000 1H16a.5.5 0 01.5.5v1.5a.5.5 0 001 0V11a.5.5 0 01.5-.5h1.5a.5.5 0 000-1H18a.5.5 0 01-.5-.5V7.5z" clipRule="evenodd" />
        <path d="M3.5 5A1.5 1.5 0 002 6.5v8A1.5 1.5 0 003.5 16h8a1.5 1.5 0 001.5-1.5V11a.5.5 0 011 0v3.5A2.5 2.5 0 0111.5 17h-8A2.5 2.5 0 011 14.5v-8A2.5 2.5 0 013.5 4H7a.5.5 0 010 1H3.5z" />
        <path d="M7 3.5a.5.5 0 00-1 0V5a.5.5 0 01-.5.5H4a.5.5 0 000 1h1.5A.5.5 0 016 7v1.5a.5.5 0 001 0V7a.5.5 0 01.5-.5H9a.5.5 0 000-1H7.5A.5.5 0 017 5V3.5z" />
    </svg>
);
