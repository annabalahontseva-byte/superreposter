'use client';

export const Logo = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="60"
      height="60"
      viewBox="0 0 60 60"
      fill="none"
      className="mt-[8px] min-w-[60px] min-h-[60px]"
      aria-label="Reposter"
    >
      <rect x="4" y="4" width="52" height="52" rx="14" fill="#612BD3" />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M19 14h14c7.2 0 12 4.4 12 11 0 4.8-2.6 8.3-7 10l8 11h-8.6l-7-10H26v10h-7V14Zm7 6v10h6.5c3.4 0 5.5-1.9 5.5-5s-2.1-5-5.5-5H26Z"
        fill="white"
      />
    </svg>
  );
};
