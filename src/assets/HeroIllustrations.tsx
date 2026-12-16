export function EducationalBusSvg({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="busBody" x1="12" y1="14" x2="168" y2="76" gradientUnits="userSpaceOnUse">
          <stop stopColor="#60A5FA" />
          <stop offset="0.55" stopColor="#2563EB" />
          <stop offset="1" stopColor="#1D4ED8" />
        </linearGradient>
        <linearGradient id="busGlass" x1="28" y1="26" x2="148" y2="50" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F8FAFC" />
          <stop offset="1" stopColor="#93C5FD" />
        </linearGradient>
      </defs>
      {/* Ground glow */}
      <ellipse cx="90" cy="86" rx="68" ry="6" fill="currentColor" fillOpacity="0.12" />
      {/* Bus chassis */}
      <rect x="14" y="18" width="150" height="54" rx="16" fill="url(#busBody)" />
      {/* Roof rack highlight */}
      <rect x="34" y="13" width="96" height="6" rx="3" fill="#60A5FA" fillOpacity="0.8" />
      {/* Windows */}
      <rect x="26" y="28" width="26" height="19" rx="5" fill="url(#busGlass)" />
      <rect x="58" y="28" width="26" height="19" rx="5" fill="url(#busGlass)" />
      <rect x="90" y="28" width="26" height="19" rx="5" fill="url(#busGlass)" />
      <path
        d="M122 28H146C151.523 28 156 32.4772 156 38V47H122V28Z"
        fill="url(#busGlass)"
      />
      {/* Stripe */}
      <rect x="14" y="53" width="150" height="5" fill="#60A5FA" />
      {/* Headlight */}
      <rect x="156" y="59" width="8" height="6" rx="3" fill="#F8FAFC" />
      {/* Wheels */}
      <circle cx="48" cy="72" r="11" fill="#0F172A" />
      <circle cx="48" cy="72" r="5" fill="#94A3B8" />
      <circle cx="132" cy="72" r="11" fill="#0F172A" />
      <circle cx="132" cy="72" r="5" fill="#94A3B8" />
    </svg>
  );
}

export function CloudSvg({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 68"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M36 56H146C160.359 56 172 44.3594 172 30C172 16.589 161.848 5.55046 148.802 4.14949C143.658 1.50089 137.823 0 131.636 0C118.234 0 106.482 7.04391 99.8986 17.6307C95.4423 14.7077 90.1095 13 84.3636 13C70.666 13 59.2427 22.699 56.5782 35.6033C53.6213 34.5649 50.4408 34 47.1273 34C32.1453 34 20 44.0736 20 56H36Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function BirdSvg({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 44 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M2 14C7.5 6 15.5 5.5 22 13C28.5 5.5 36.5 6 42 14"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
