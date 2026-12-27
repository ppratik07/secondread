// Half-circle score gauge. `score` fills the arc from the left.
export function Gauge({ score }) {
  return (
    <svg className="gauge" viewBox="0 0 200 116" role="img" aria-label={`Score: ${score} out of 100`}>
      <path className="gauge-track" d="M16 100a84 84 0 0 1 168 0" pathLength="100" />
      <path
        className="gauge-fill"
        d="M16 100a84 84 0 0 1 168 0"
        pathLength="100"
        strokeDasharray={`${score} 100`}
      />
      <text className="gauge-score" x="100" y="92" textAnchor="middle">
        {score}
      </text>
    </svg>
  )
}

const rows = [
  { y: 292, tone: 'critical', title: 176, line: 236 },
  { y: 356, tone: 'critical', title: 206, line: 218 },
  { y: 420, tone: 'high', title: 158, line: 244 },
]

// The hero art: an inspection report on a desk, daylight from the left.
export function InspectionReport() {
  return (
    <svg
      className="report-art"
      viewBox="0 0 520 580"
      role="img"
      aria-label="A paper inspection report with a score dial reading 58, three flagged issues, and a green PASS stamp"
    >
      <defs>
        <linearGradient id="daylight" x1="0" y1="0" x2="1" y2="0.35">
          <stop offset="0" className="light-on" />
          <stop offset="0.75" className="light-off" />
        </linearGradient>
        <filter id="soft" x="-20%" y="-20%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
        <clipPath id="desk">
          <rect width="520" height="580" rx="8" />
        </clipPath>
      </defs>

      <g clipPath="url(#desk)">
        <rect className="desk" width="520" height="580" />
        <rect width="520" height="580" fill="url(#daylight)" />

        <g transform="rotate(3 260 290)">
          <rect className="paper-shadow" x="92" y="62" width="364" height="484" filter="url(#soft)" />
          <rect className="paper" x="76" y="42" width="368" height="492" rx="8" />

          <text className="art-title" x="104" y="86">Inspection report</text>
          <text className="art-meta" x="104" y="108">bookwell-app</text>
          <path className="art-rule" d="M104 126h312" />

          <path className="gauge-track" d="M182 236a78 78 0 0 1 156 0" pathLength="100" />
          <path
            className="gauge-fill"
            d="M182 236a78 78 0 0 1 156 0"
            pathLength="100"
            strokeDasharray="58 100"
          />
          <text className="art-score" x="260" y="230" textAnchor="middle">58</text>

          {rows.map((row) => (
            <g key={row.y}>
              <path className="art-rule" d={`M104 ${row.y - 20}h312`} />
              <rect className={`flag flag-${row.tone}`} x="104" y={row.y} width="24" height="24" rx="8" />
              <path className={`flag-mark mark-${row.tone}`} d={`M116 ${row.y + 6}v7m0 4.500v.5`} />
              <path className="ink-line" d={`M144 ${row.y + 5}h${row.title}`} />
              <path className="ink-line faint" d={`M144 ${row.y + 21}h${row.line}`} />
            </g>
          ))}

          <g className="stamp" transform="rotate(-9 366 496)">
            <rect x="318" y="474" width="100" height="44" rx="8" />
            <text x="368" y="505" textAnchor="middle">PASS</text>
          </g>
        </g>
      </g>
    </svg>
  )
}

const paths = {
  gauge: 'M4 18a9 9 0 1 1 16 0M12 14l4-5M12 14h.01',
  book: 'M12 7v13M12 7c-2-2-5-2.500-9-2.500V17c4 0 7 .5 9 3 2-2.500 5-3 9-3V4.500C17 4.500 14 5 12 7Z',
  tag: 'M3 4v7.500l9 9 8.500-8.500-9-9H4a1 1 0 0 0-1 1ZM7.500 7.500h.01',
  plane: 'M21 3 3 10l7 4 4 7 7-18ZM10 14 21 3',
  layers: 'm12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5',
  lock: 'M6 11h12a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1ZM8 11V7a4 4 0 0 1 8 0v4',
  check: 'm5 12.500 4.500 4.500L19 7.500',
  chevron: 'm6 9 6 6 6-6',
  close: 'M6 6l12 12M18 6 6 18',
}

export function Icon({ name }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  )
}
