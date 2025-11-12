import React from 'react';

export const TimelineIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
      <path fillRule="evenodd" d="M1 10a.75.75 0 01.75-.75h16.5a.75.75 0 010 1.5H1.75A.75.75 0 011 10z" clipRule="evenodd" />
      <path fillRule="evenodd" d="M5 10a2 2 0 11-4 0 2 2 0 014 0zM11 10a2 2 0 11-4 0 2 2 0 014 0zM17 10a2 2 0 11-4 0 2 2 0 014 0z" clipRule="evenodd" />
    </svg>
);
