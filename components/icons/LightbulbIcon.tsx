import React from 'react';

export const LightbulbIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
      <path fillRule="evenodd" d="M10 2a.75.75 0 01.75.75v1.252a3.766 3.766 0 012.358 3.11 4.5 4.5 0 01-2.936 5.234.75.75 0 01-.36 1.488V15.5h.75a.75.75 0 010 1.5h-3a.75.75 0 010-1.5h.75v-.662a.75.75 0 01-.36-1.488A4.5 4.5 0 016.892 7.112 3.766 3.766 0 019.25 4.002V2.75A.75.75 0 0110 2zM8.5 17a1.5 1.5 0 113 0h-3z" clipRule="evenodd" />
    </svg>
);
