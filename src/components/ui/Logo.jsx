import { useId } from 'react';
import { Link } from 'react-router-dom';

export default function Logo({ className = '', showText = true }) {
  const gradientId = useId();

  return (
    <Link to="/" className={`flex items-center gap-2.5 ${className}`}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        <rect x="4" y="4" width="56" height="56" rx="16" fill={`url(#${gradientId})`} />
        <path
          d="M32 14 L48 23 L48 41 L32 50 L16 41 L16 23 Z"
          fill="none"
          stroke="#05080f"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path d="M32 14 L32 50" stroke="#05080f" strokeWidth="2" opacity="0.8" />
        <path d="M16 23 L32 32 L48 23" stroke="#05080f" strokeWidth="2" opacity="0.8" />
        <defs>
          <linearGradient
            id={gradientId}
            x1="8"
            y1="8"
            x2="56"
            y2="56"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#22d3ee" />
            <stop offset="1" stopColor="#a3e635" />
          </linearGradient>
        </defs>
      </svg>

      {showText && (
        <span className="font-display text-xl font-bold tracking-tight gradient-text">
          Voxelinity
        </span>
      )}
    </Link>
  );
}
