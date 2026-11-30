export default function Logo({ className = 'h-9 w-9 sm:h-10 sm:w-10' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={`${className} shrink-0 drop-shadow-md`}
    >
      <defs>
        <linearGradient id="de-nav-bg" x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2DD4BF" />
          <stop offset="55%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#6366F1" />
        </linearGradient>
        <linearGradient id="de-nav-guide" x1="16" y1="32" x2="48" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="100%" stopColor="#FDE047" />
        </linearGradient>
      </defs>

      <rect x="4" y="4" width="56" height="56" rx="15" fill="url(#de-nav-bg)" />

      <path
        d="M15 21C15 19.343 16.343 18 18 18H28.5C30.433 18 32 19.567 32 21.5V45.5C32 44.119 30.881 43 29.5 43H18C16.343 43 15 41.657 15 40V21Z"
        fill="#0F172A"
        fillOpacity="0.92"
      />
      <path
        d="M49 21C49 19.343 47.657 18 46 18H35.5C33.567 18 32 19.567 32 21.5V45.5C32 44.119 33.119 43 34.5 43H46C47.657 43 49 41.657 49 40V21Z"
        fill="#0F172A"
        fillOpacity="0.82"
      />

      <rect x="19" y="23.5" width="9" height="2.4" rx="1.2" fill="#94A3B8" />
      <rect x="19" y="29" width="9" height="2.8" rx="1.4" fill="url(#de-nav-guide)" />
      <rect x="19" y="35" width="7" height="2.4" rx="1.2" fill="#94A3B8" />

      <rect x="36" y="23.5" width="9" height="2.4" rx="1.2" fill="#94A3B8" />
      <rect x="36" y="29" width="9" height="2.8" rx="1.4" fill="url(#de-nav-guide)" />
      <rect x="36" y="35" width="8" height="2.4" rx="1.2" fill="#94A3B8" />

      <rect x="13" y="27.5" width="38" height="5.8" rx="2.9" fill="#FDE047" fillOpacity="0.22" />
    </svg>
  );
}
