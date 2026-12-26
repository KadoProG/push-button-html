import type { SceneProps } from '../sceneries';
import { Platform } from './Platform';

export function Sea({ className, station }: SceneProps) {
  return (
    <svg className={className} viewBox="0 0 250 316" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="sea-sky" x2="0" y2="1">
          <stop offset="0" stopColor="#3f9be6" />
          <stop offset="1" stopColor="#c9ebfb" />
        </linearGradient>
        <linearGradient id="sea-water" x2="0" y2="1">
          <stop offset="0" stopColor="#8fd0ea" />
          <stop offset="0.25" stopColor="#2f8fca" />
          <stop offset="1" stopColor="#1c6ba8" />
        </linearGradient>
      </defs>
      <path fill="url(#sea-sky)" d="M0 0h250v176H0z" />
      <circle cx="186" cy="52" r="36" fill="#fff" opacity="0.25" />
      <circle cx="186" cy="52" r="20" fill="#fffbe0" />
      <path
        fill="#fff"
        opacity="0.92"
        d="M22 88q4-18 24-13 10-17 30-3 20-3 22 16zM132 126q8-13 24-8 12-9 24 8zM-10 140q10-10 26-4 14-6 22 4z"
      />
      {/* 沖の島 */}
      <path fill="#4f8f72" d="M140 176q22-26 52-12 26-12 58 12z" />
      <path fill="#3d7a60" d="M196 176q16-14 32-8 14-4 22 8z" />
      <path fill="url(#sea-water)" d="M0 174h250v66H0z" />
      <path
        stroke="#fff"
        strokeOpacity="0.6"
        strokeWidth="1.5"
        strokeLinecap="round"
        d="M20 190h46M110 186h70M150 200h60M40 206h60M96 220h80M10 224h40M196 214h40"
      />
      <Platform station={station} />
    </svg>
  );
}
