import React from 'react';

export const AlertTriangleIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
        <path fillRule="evenodd" d="M10.868 2.884c.321-.576.94-1.036 1.632-1.036.69 0 1.31.46 1.631 1.036l7.217 12.991c.32.576.32 1.282.001 1.858a2.121 2.121 0 01-1.632 1.036H3.344a2.121 2.121 0 01-1.632-1.036c-.32-.576-.32-1.282 0-1.858l7.217-12.99zM10 5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
    </svg>
);