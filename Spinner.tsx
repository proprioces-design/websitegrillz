import React from 'react';

interface SpinnerProps {
    size?: string; // e.g., "w-10 h-10"
}

export const Spinner: React.FC<SpinnerProps> = ({ size = "w-12 h-12" }) => (
    <svg className={`spinner ${size}`} viewBox="0 0 50 50">
        <circle className="path" cx="25" cy="25" r="20" fill="none" strokeWidth="5"></circle>
    </svg>
);
