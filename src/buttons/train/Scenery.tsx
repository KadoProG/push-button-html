type Props = { className?: string };

/** ドアの向こうに見える、海の駅 */
export function Scenery({ className }: Props) {
  return (
    <svg className={className} viewBox="0 0 250 342" preserveAspectRatio="none" aria-hidden="true">
      {/* 空と太陽、雲 */}
      <path fill="#9bd7f0" d="M0 0h250v342H0z" />
      <circle cx="180" cy="62" r="24" fill="#fff3b8" />
      <path
        fill="#fff"
        d="M28 84q6-20 26-14 12-18 32-2 20-2 20 16zM150 124q8-14 24-8 14-8 24 8z"
      />
      {/* 山 */}
      <path fill="#5fa564" d="M0 176q50-62 108-26 50-34 142 22v30H0z" />
      {/* 海と波 */}
      <path fill="#2f86bd" d="M0 188h250v66H0z" />
      <path fill="#8cc7e6" d="M20 204h60v4H20zM120 218h80v4h-80zM50 234h54v4H50z" />
      {/* ホームと柵 */}
      <path fill="#c9c4b8" d="M0 254h250v88H0z" />
      <path fill="#f2b705" d="M0 286h250v16H0z" />
      <path
        fill="#6b675f"
        d="M0 238h250v5H0zM20 238h5v20h-5zM80 238h5v20h-5zM140 238h5v20h-5zM200 238h5v20h-5z"
      />
    </svg>
  );
}
