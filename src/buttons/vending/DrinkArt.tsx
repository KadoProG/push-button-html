import type { Drink } from './drinks';

type Props = { drink: Drink; shape: Drink['shape']; className?: string };

/** 缶やペットボトルの絵 */
export function DrinkArt({ drink, shape, className }: Props) {
  const { color, mark } = drink;
  return (
    <svg className={className} viewBox="0 0 40 80" aria-hidden="true">
      {shape === 'can' ? (
        <>
          <rect x="6" y="8" width="28" height="68" rx="5" fill={color} />
          <path fill="#c9cfd3" d="M8 8h24q2 0 2 3v4H6v-4q0-3 2-3zM6 69h28v3q0 4-4 4H10q-4 0-4-4z" />
          <rect x="6" y="28" width="28" height="24" fill="#fff" opacity="0.92" />
        </>
      ) : (
        <>
          <rect x="14" y="2" width="12" height="7" rx="1.5" fill="#fff" stroke="#00000030" />
          <path
            fill={color}
            opacity="0.88"
            d="M15 9h10v5q7 4 7 13v43q0 6-6 6H14q-6 0-6-6V27q0-9 7-13z"
          />
          <rect x="8" y="34" width="24" height="22" fill="#fff" opacity="0.92" />
        </>
      )}
      <text
        x="20"
        y={shape === 'can' ? 46 : 51}
        textAnchor="middle"
        fontSize="15"
        fontWeight="700"
        fill={color}
        fontFamily="'Zen Maru Gothic', sans-serif"
      >
        {mark}
      </text>
      {/* 照り返し */}
      <rect x="10" y="12" width="4" height="60" rx="2" fill="#fff" opacity="0.3" />
    </svg>
  );
}
