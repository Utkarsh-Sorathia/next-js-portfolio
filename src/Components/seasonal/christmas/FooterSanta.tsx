'use client';

import { useEffect, useRef, useState } from 'react';
import { useHolidayMoment } from './useHolidayMoment';

const CREAM = '#f5f3ee';
const RED = '#dc4a4a';
const GREEN = '#2f8a4f';

/** Santa peeking over the footer garland. Says hello on hover, tap or Enter. */
export default function FooterSanta() {
  const moment = useHolidayMoment();
  const [wish, emoji] =
    moment === 'newyear' ? ['Happy New Year 2027!', '🎉'] : moment === 'holidays' ? ['Happy Holidays!', '🎄'] : ['Merry Christmas!', '🎄'];
  const [talking, setTalking] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const hush = () => {
    clearTimeout(timer.current);
    setTalking(false);
  };
  const greet = () => {
    clearTimeout(timer.current);
    setTalking(true);
    timer.current = setTimeout(() => setTalking(false), 4000);
  };

  return (
    <div className="xmas-peek">
      <button
        type="button"
        className="xmas-peek__santa"
        aria-label="Say hello to Santa"
        onClick={greet}
        onPointerEnter={(e) => e.pointerType === 'mouse' && greet()}
        onPointerLeave={(e) => e.pointerType === 'mouse' && hush()}
      >
        <svg viewBox="-32 -60 66 60" aria-hidden="true" focusable="false">
          {/* waving arm */}
          <g className="xmas-peek__arm">
            <path d="M17 -12 Q24 -20 25.5 -31" stroke={RED} strokeWidth="7" strokeLinecap="round" fill="none" />
            <path d="M21.6 -29.8 L29.4 -31.6" stroke={CREAM} strokeWidth="3.6" strokeLinecap="round" />
            <circle cx="26" cy="-35.6" r="4.2" fill={GREEN} />
            <circle cx="22.6" cy="-34.4" r="1.9" fill={GREEN} />
          </g>
          {/* coat */}
          <path d="M-25 0 Q-25 -19 0 -21 Q25 -19 25 0 Z" fill={RED} />
          <path d="M-25 0 Q-25 -19 0 -21 L0 0 Z" opacity="0.08" />
          <rect x="-3" y="-20" width="6" height="20" fill={CREAM} />
          {/* face and beard */}
          <circle cx="0" cy="-31" r="9.6" fill="#f2c4a0" />
          <path
            d="M-13.5 -31 Q-15.5 -15 -6.5 -8.5 Q0 -4.5 6.5 -8.5 Q15.5 -15 13.5 -31 Q10 -24 0 -24 Q-10 -24 -13.5 -31 Z"
            fill={CREAM}
          />
          <g fill="#f0907c" opacity="0.55">
            <circle cx="-5.2" cy="-29.4" r="2.1" />
            <circle cx="5.2" cy="-29.4" r="2.1" />
          </g>
          <path
            d="M-5.6 -32.6 q1.6 -1.7 3.2 0 M2.4 -32.6 q1.6 -1.7 3.2 0"
            stroke="#3a2a22"
            strokeWidth="1.15"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M0 -27.4 Q-4.2 -30.4 -8.6 -26.4 Q-4.2 -24.6 0 -26.4 Q4.2 -24.6 8.6 -26.4 Q4.2 -30.4 0 -27.4 Z"
            fill="#fff"
          />
          <circle cx="0" cy="-29.6" r="2.1" fill="#e58a72" />
          {/* hat */}
          <path
            d="M-10.6 -37.5 Q-8.5 -50.5 4 -53.5 Q14.5 -55.5 20.5 -44 Q12.5 -47.5 8.5 -44.5 Q10.8 -40.5 10.6 -37.5 Z"
            fill={RED}
          />
          <rect x="-12.4" y="-40.6" width="24.8" height="5.8" rx="2.9" fill={CREAM} />
          <circle cx="20.6" cy="-43.2" r="3.5" fill={CREAM} />
        </svg>
      </button>
      <span role="status">
        {talking && (
          <span className="xmas-peek__bubble">
            {wish} <span aria-hidden="true">{emoji}</span>
          </span>
        )}
      </span>
    </div>
  );
}
