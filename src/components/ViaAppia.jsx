// Line drawing of the Via Appia: a paved road to the horizon, cypress trees and an "M·P·I" milestone.
// Decorative (the figcaption carries the meaning).

// [x, baseY, height, halfWidth]
const TREES = [
  [70, 152, 92, 12], [150, 146, 64, 9], [214, 143, 44, 7], [254, 141, 28, 5],
  [548, 152, 98, 13], [452, 146, 66, 9], [392, 143, 46, 7], [350, 141, 30, 5],
];

const cypress = ([x, b, h, w]) =>
  `M${x} ${b}C${x - w} ${b - h * 0.35} ${x - w * 0.55} ${b - h * 0.8} ${x} ${b - h}` +
  `C${x + w * 0.55} ${b - h * 0.8} ${x + w} ${b - h * 0.35} ${x} ${b}Z`;

// Road edges run from (120,220)/(480,220) to the vanishing point around (300,140).
const PAVING_Y = [206, 192, 179, 168, 158, 150, 144];
const roadX = (y) => ((220 - y) / 80) * 172;

export default function ViaAppia() {
  return (
    <svg className="via-appia" viewBox="0 0 600 220" aria-hidden="true" focusable="false">
      <g fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="300" cy="112" r="18" stroke="var(--ornament)" />
        <path d="M0 140Q70 112 150 128T300 132T450 122T600 136" stroke="currentColor" opacity="0.5" />
        <path d="M0 140H600" stroke="currentColor" opacity="0.35" />

        <path d="M120 220L292 140M480 220L308 140" stroke="var(--ornament)" />
        {PAVING_Y.map((y) => (
          <path key={y} d={`M${120 + roadX(y)} ${y}H${480 - roadX(y)}`} stroke="var(--ornament)" opacity="0.55" />
        ))}

        {TREES.map((t) => (
          <g key={t[0]} stroke="currentColor">
            <path d={cypress(t)} fill="currentColor" fillOpacity="0.12" />
            <path d={`M${t[0]} ${t[1]}V${t[1] + 4}`} />
          </g>
        ))}

        <path d="M500 214V174Q515 160 530 174V214Z" stroke="var(--ornament)" fill="var(--surface)" />
        <path d="M494 214H536" stroke="var(--ornament)" />
      </g>
      <text x="515" y="196" textAnchor="middle" className="milestone-text">
        M·P·I
      </text>
    </svg>
  );
}
