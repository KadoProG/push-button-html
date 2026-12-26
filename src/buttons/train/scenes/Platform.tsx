type Props = {
  station: string;
  /** ホームの床の色 */
  floor?: string;
  /** 点字ブロックの色 */
  line?: string;
  /** 駅名標の地の色 */
  board?: string;
};

/** 手前に見えるホーム。柵、駅名標、点字ブロック。景色は 250×316 の座標で描く */
export function Platform({ station, floor = '#c4beb1', line = '#f2b705', board = '#fff' }: Props) {
  return (
    <g>
      {/* 柵 */}
      <path
        fill="#5f5b54"
        d="M0 214h250v4H0zM14 214h4v26h-4zM64 214h4v26h-4zM114 214h4v26h-4zM164 214h4v26h-4zM214 214h4v26h-4z"
      />
      {/* 駅名標 */}
      <path fill="#4a4741" d="M40 226h4v14h-4zM92 226h4v14h-4z" />
      <rect x="28" y="192" width="80" height="34" rx="2" fill={board} stroke="#4a4741" strokeWidth="1.5" />
      <rect x="28" y="216" width="80" height="5" fill="#1f8f5a" />
      <text
        x="68"
        y="211"
        textAnchor="middle"
        fontSize="15"
        fontWeight="700"
        fill="#1c1c1c"
        fontFamily="'Zen Maru Gothic', sans-serif"
      >
        {station}
      </text>
      {/* 床と点字ブロック */}
      <path fill={floor} d="M0 238h250v78H0z" />
      <path fill="#0000001a" d="M0 238h250v4H0z" />
      <path fill={line} d="M0 268h250v14H0z" />
      <path
        stroke="#00000030"
        strokeWidth="2"
        strokeDasharray="3 7"
        d="M0 272h250M0 278h250"
      />
      <path fill="#00000022" d="M0 300h250v16H0z" />
    </g>
  );
}
