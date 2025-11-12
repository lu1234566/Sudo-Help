import React from 'react';

export const MusicNoteIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
        <path d="M7 4a1 1 0 00-2 0v7.025A3.004 3.004 0 004 11c-1.657 0-3 1.343-3 3s1.343 3 3 3 3-1.343 3-3V5.707l7 1.75V13a3.004 3.004 0 00-1-2.025V6.364l-6-1.5V4z" />
        <path d="M14 11a3.001 3.001 0 00-2.025.801l.025.025A3 3 0 1014 11z" />
    </svg>
);
