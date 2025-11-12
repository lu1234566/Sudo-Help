import React from 'react';

export const JournalIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
      <path d="M5.5 3.5A1.5 1.5 0 017 2h6a1.5 1.5 0 011.5 1.5v1.5H7A1.5 1.5 0 005.5 5v10A1.5 1.5 0 007 16.5h7.5V18H7a3 3 0 01-3-3V5a3 3 0 013-3h1.5z" />
      <path d="M8.5 5.5a1 1 0 00-1 1v8a1 1 0 001 1h6a1 1 0 001-1v-8a1 1 0 00-1-1h-6z" />
    </svg>
);
