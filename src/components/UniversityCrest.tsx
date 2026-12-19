interface UniversityCrestProps {
  className?: string;
}

export function UniversityCrest({ className = 'w-10 h-10' }: UniversityCrestProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M32 5L54 13V30.5C54 44.5 44.2 54.4 32 59C19.8 54.4 10 44.5 10 30.5V13L32 5Z"
        fill="#111F35"
        stroke="#D6CEBE"
        strokeWidth="2"
      />
      <path
        d="M32 10L49 16.3V30.2C49 41.2 41.4 49.4 32 53.3C22.6 49.4 15 41.2 15 30.2V16.3L32 10Z"
        stroke="#FCFAF4"
        strokeOpacity="0.35"
        strokeWidth="1.2"
      />
      <path
        d="M21 25C25.5 23.2 29.2 24.4 32 26.8C34.8 24.4 38.5 23.2 43 25V39.2C38.5 37.5 34.8 38.7 32 41C29.2 38.7 25.5 37.5 21 39.2V25Z"
        fill="#FCFAF4"
      />
      <line x1="32" y1="26.8" x2="32" y2="41" stroke="#111F35" strokeWidth="1.4" />
      <circle cx="32" cy="18.5" r="2.6" fill="#1D4ED8" stroke="#FCFAF4" strokeWidth="1.2" />
      <path d="M23 45.5H41" stroke="#FCFAF4" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.8" />
    </svg>
  );
}

export function CampusSeal({ className = 'w-28 h-28' }: UniversityCrestProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="60" cy="60" r="56" stroke="#111F35" strokeOpacity="0.28" strokeWidth="1.5" />
      <circle cx="60" cy="60" r="49" stroke="#111F35" strokeOpacity="0.2" strokeWidth="1" strokeDasharray="3 3" />
      <circle cx="60" cy="60" r="34" stroke="#111F35" strokeOpacity="0.24" strokeWidth="1" />
      <path
        id="seal-top-arc"
        d="M 19,60 A 41,41 0 1,1 101,60"
        fill="none"
      />
      <path
        id="seal-bottom-arc"
        d="M 101,60 A 41,41 0 1,1 19,60"
        fill="none"
      />
      <text
        fill="#111F35"
        fillOpacity="0.58"
        fontSize="7.4"
        fontFamily="IBM Plex Mono, monospace"
        letterSpacing="1.6"
        fontWeight="600"
      >
        <textPath href="#seal-top-arc" startOffset="50%" textAnchor="middle">
          OFFICE OF CLUB AFFAIRS
        </textPath>
      </text>
      <text
        fill="#111F35"
        fillOpacity="0.5"
        fontSize="6.7"
        fontFamily="IBM Plex Mono, monospace"
        letterSpacing="1.5"
      >
        <textPath href="#seal-bottom-arc" startOffset="50%" textAnchor="middle">
          EST. 1998 · FORM 404/B
        </textPath>
      </text>
      <path
        d="M46 53C51.5 50.8 56.2 52.3 60 55.2C63.8 52.3 68.5 50.8 74 53V69C68.5 66.8 63.8 68.3 60 71.2C56.2 68.3 51.5 66.8 46 69V53Z"
        stroke="#1D4ED8"
        strokeOpacity="0.6"
        strokeWidth="1.5"
      />
      <line x1="60" y1="55.2" x2="60" y2="71.2" stroke="#1D4ED8" strokeOpacity="0.6" strokeWidth="1.3" />
      <circle cx="60" cy="46.5" r="2.5" fill="#B45309" fillOpacity="0.7" />
      <text
        x="60"
        y="83"
        textAnchor="middle"
        fill="#111F35"
        fillOpacity="0.45"
        fontSize="6.5"
        fontFamily="IBM Plex Mono, monospace"
        letterSpacing="1.2"
      >
        OFFICIAL
      </text>
    </svg>
  );
}
