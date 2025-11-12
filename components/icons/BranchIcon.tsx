import React from 'react';

export const BranchIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
      <path fillRule="evenodd" d="M6 3a3 3 0 00-3 3v2.25a.75.75 0 001.5 0V6a1.5 1.5 0 011.5-1.5h1.5a.75.75 0 000-1.5H6zM14 3a3 3 0 013 3v2.25a.75.75 0 01-1.5 0V6a1.5 1.5 0 00-1.5-1.5h-1.5a.75.75 0 010-1.5H14zM3 14a3 3 0 013-3h2.25a.75.75 0 010 1.5H6a1.5 1.5 0 00-1.5 1.5v1.5a.75.75 0 01-1.5 0V14zM17 14a3 3 0 00-3-3h-2.25a.75.75 0 000 1.5H14a1.5 1.5 0 011.5 1.5v1.5a.75.75 0 001.5 0V14z" clipRule="evenodd" />
      <path d="M10.5 6.75a.75.75 0 00-1.5 0v6.5a.75.75 0 001.5 0v-6.5z" />
    </svg>
);
