import React from 'react';

export const LoadIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
      <path d="M3.75 3A1.75 1.75 0 002 4.75v1.265a.75.75 0 001.5 0V4.75a.25.25 0 01.25-.25h3.5a.25.25 0 01.25.25v2a.25.25 0 00.25.25h6a.25.25 0 00.25-.25v-2a.25.25 0 01.25-.25h3.5a.25.25 0 01.25.25v1.265a.75.75 0 001.5 0V4.75A1.75 1.75 0 0016.25 3h-12.5z" />
      <path d="M3.5 10a.75.75 0 00-1.5 0v5.25A1.75 1.75 0 003.75 17h12.5A1.75 1.75 0 0018 15.25V10a.75.75 0 00-1.5 0v5.25a.25.25 0 01-.25.25H3.75a.25.25 0 01-.25-.25V10z" />
    </svg>
);
