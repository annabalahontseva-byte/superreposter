import React from 'react';

export const LogoTextComponent = () => {
  return (
    <svg
      width="150"
      height="33"
      viewBox="0 0 150 33"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Reposter"
    >
      <g transform="translate(-2.5 -2.5) scale(0.63)">
        <rect x="4" y="4" width="52" height="52" rx="14" fill="#612BD3" />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M19 14h14c7.2 0 12 4.4 12 11 0 4.8-2.6 8.3-7 10l8 11h-8.6l-7-10H26v10h-7V14Zm7 6v10h6.5c3.4 0 5.5-1.9 5.5-5s-2.1-5-5.5-5H26Z"
          fill="white"
        />
      </g>
      <text x="41" y="25" fontSize="25" fontWeight="700" fill="currentColor">
        Reposter
      </text>
    </svg>
  );
};
