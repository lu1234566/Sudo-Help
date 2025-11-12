import React from 'react';

export const TuneIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
        <path d="M10 3.75a.75.75 0 01.75.75v.512c.38.08.74.205 1.08.381a.75.75 0 01.52.926l-.26 1.04a.75.75 0 01-.926.52 4.14 4.14 0 00-1.414.962.75.75 0 01-1.07 0 4.127 4.127 0 00-2.433 0 .75.75 0 01-1.07 0 4.14 4.14 0 00-1.414-.962.75.75 0 01-.926-.52l-.26-1.04a.75.75 0 01.52-.926c.34-.176.7-.302 1.08-.381V4.5a.75.75 0 01.75-.75z" />
        <path fillRule="evenodd" d="M10 1a9 9 0 100 18 9 9 0 000-18zM9.25 10.158a5.64 5.64 0 011.5 0V15.5a.75.75 0 01-1.5 0v-5.342z" clipRule="evenodd" />
    </svg>
);
