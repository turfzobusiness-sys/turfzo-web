import React from "react";

export function GiSoccerBall(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="12" r="10" />
      <polygon points="12 7 15 9.5 14 13 10 13 9 9.5 12 7" fill="currentColor" fillOpacity="0.2" />
      <path d="M12 2v5" />
      <path d="M15 9.5l4.5-2" />
      <path d="M14 13l3.5 4" />
      <path d="M10 13l-3.5 4" />
      <path d="M9 9.5l-4.5-2" />
    </svg>
  );
}

export function GiCricketBat(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M18 2l4 4-2 2-4-4 2-2z" />
      <path d="M16 4l-9 9a2 2 0 0 0-.5 1.5l.5 4.5 4.5.5a2 2 0 0 0 1.5-.5l9-9" />
      <line x1="2" y1="22" x2="6" y2="18" />
    </svg>
  );
}

export function GiShuttlecock(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="19" r="3" />
      <path d="M10 16L6 5h12l-4 11" />
      <line x1="8" y1="10" x2="16" y2="10" />
      <line x1="12" y1="5" x2="12" y2="16" />
    </svg>
  );
}

export function GiTennisRacket(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <ellipse cx="15" cy="9" rx="6" ry="7" />
      <path d="M9 13l-6 8" />
      <line x1="12" y1="9" x2="18" y2="9" />
      <line x1="15" y1="5" x2="15" y2="13" />
    </svg>
  );
}

export function GiAmericanFootballBall(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M4.5 19.5c7-1 14-8 15-15-7 1-14 8-15 15z" />
      <line x1="8" y1="16" x2="16" y2="8" />
      <line x1="10.5" y1="11.5" x2="12.5" y2="13.5" />
      <line x1="12.5" y1="9.5" x2="14.5" y2="11.5" />
    </svg>
  );
}
