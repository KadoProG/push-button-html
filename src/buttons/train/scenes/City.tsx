import type { SceneProps } from '../sceneries';
import { Platform } from './Platform';

export function City({ className, station }: SceneProps) {
  return (
    <svg className={className} viewBox="0 0 250 316" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="city-sky" x2="0" y2="1">
          <stop offset="0" stopColor="#8fb8e0" />
          <stop offset="1" stopColor="#f3ece2" />
        </linearGradient>
        <pattern id="city-windows" width="8" height="10" patternUnits="userSpaceOnUse">
          <rect x="2" y="2" width="4" height="5" fill="#dfeaf5" opacity="0.75" />
        </pattern>
      </defs>
      <path fill="url(#city-sky)" d="M0 0h250v240H0z" />
      {/* 遠くのビル */}
      <path
        fill="#a9b9cc"
        d="M0 96h26v144H0zM30 70h30v170H30zM64 110h22v130H64zM92 54h34v186H92zM130 92h26v148h-26zM160 40h8v28h18v172h-26zM192 84h28v156h-28zM224 104h26v136h-26z"
      />
      <path stroke="#a9b9cc" strokeWidth="2" d="M109 54V28M173 40V14" />
      {/* 手前のビル */}
      <path
        fill="#64768c"
        d="M-6 136h40v104H-6zM40 118h34v122H40zM80 150h30v90H80zM116 108h40v132h-40zM162 142h30v98h-30zM198 124h36v116h-36zM238 150h20v90h-20z"
      />
      <path
        fill="url(#city-windows)"
        d="M-6 138h40v100H-6zM40 120h34v118H40zM80 152h30v86H80zM116 110h40v128h-40zM162 144h30v94h-30zM198 126h36v112h-36z"
      />
      {/* 向かいのホームの屋根 */}
      <path fill="#39424d" d="M0 196h250v8H0zM30 204h5v36h-5zM130 204h5v36h-5zM226 204h5v36h-5z" />
      <Platform station={station} floor="#b9bcc0" />
    </svg>
  );
}
