import React from 'react';

export const DialogueIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
      <path fillRule="evenodd" d="M10 2a8 8 0 100 16 8 8 0 000-16zM5.757 7.086a.75.75 0 011.061 0l1.414 1.414a.75.75 0 01-1.06 1.06L5.757 8.146a.75.75 0 010-1.06zm4.764 4.4a.75.75 0 011.06 0l1.415 1.414a.75.75 0 01-1.06 1.06l-1.415-1.414a.75.75 0 010-1.06zm-3.536-4.4a.75.75 0 00-1.06 0L5.51 8.5a.75.75 0 101.06 1.061l1.414-1.414a.75.75 0 00-1.06-1.061zm6.036 4.4a.75.75 0 00-1.06 0l-1.414 1.414a.75.75 0 001.06 1.06l1.414-1.414a.75.75 0 000-1.06z" clipRule="evenodd" />
    </svg>
);
