/** A hand-drawn style picture of the grounds. Positions are impressionistic, not surveyed. */

// Hand-placed clumps keep the planting loose without any randomness at render time.
const mango = [
  [96, 332],
  [132, 306],
  [118, 372],
  [86, 420],
  [150, 452],
  [108, 498],
  [190, 540],
  [150, 566],
  [262, 596],
  [318, 612],
  [700, 596],
  [748, 570],
  [806, 548],
  [868, 500],
  [902, 446],
  [884, 384],
  [920, 330],
  [846, 304],
  [642, 612],
  [586, 624],
  [232, 312],
  [610, 300],
  [668, 286],
  [468, 306],
  [872, 556],
  [76, 372],
  [214, 598],
  [790, 604],
];
const palms = [
  [182, 292],
  [300, 278],
  [388, 292],
  [560, 278],
  [736, 296],
  [790, 282],
  [906, 262],
  [70, 292],
  [356, 602],
  [530, 612],
  [934, 396],
  [196, 470],
];

const Mango = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx="4" cy="20" rx="24" ry="7" fill="#4c4f38" opacity="0.22" />
    <path d="M0 18V2" stroke="#6a5642" strokeWidth="4" />
    <circle cx="-11" cy="-2" r="15" fill="#6f7a55" />
    <circle cx="11" cy="-4" r="16" fill="#667150" />
    <circle cx="0" cy="-15" r="15" fill="#87906a" />
    <path d="M-15-6q6-5 11 0M2-17q6-4 11 1M6 2q5-4 10 0" stroke="#4f5a3c" fill="none" />
  </g>
);

const Palm = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx="8" cy="40" rx="18" ry="5" fill="#4c4f38" opacity="0.22" />
    <path d="M2 40Q-5 16 4-10" stroke="#667148" strokeWidth="4.5" fill="none" />
    <path
      d="M4-10Q-16-24-30-6Q-14-14 4-10Q-8-34-26-34Q-6-30 4-10Q8-36 26-34Q14-26 4-10Q26-24 36-4Q20-14 4-10Q22-6 24 10Q14-6 4-10"
      fill="#667148"
      stroke="#4d5736"
      strokeWidth="1"
    />
  </g>
);

const RedHouse = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx="14" cy="46" rx="54" ry="10" fill="#4c4f38" opacity="0.25" />
    <path d="M-34 8H16V44H-34Z" fill="#a8684f" />
    <path d="M16 8 46-2V30L16 44Z" fill="#8f5540" />
    <path d="M-44 10-14-22 26 10Z" fill="#b5755a" />
    <path d="M-14-22 20-32 56 0 26 10Z" fill="#9c5f47" />
    <path d="M-6-18 32 6M4-24 42 2M-34 4H14M-24-6H6" stroke="#7d4a37" strokeWidth="1" />
    <path d="M-14 22h12v22h-12zM-28 18h9v10h-9zM4 18h8v10H4z" fill="#f1dfc2" />
  </g>
);

export default function ResortIllustration() {
  return (
    <svg
      viewBox="0 0 1000 680"
      role="img"
      aria-label="Illustration of the grounds: the lake and hills, La Maison Rouge, Maison de Verre, Le Rocher Villa, rope course, pool, bonfire circle and stone steps among mango and palm trees"
    >
      <defs>
        <filter id="sketch" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="2" seed="7" />
          <feDisplacementMap in="SourceGraphic" scale="6" />
        </filter>
      </defs>
      <g filter="url(#sketch)" strokeLinecap="round" strokeLinejoin="round">
        {/* far hills */}
        <path
          d="M40 170Q150 40 290 108Q390 30 520 96Q660 20 780 98Q880 60 970 170Z"
          fill="#aab29a"
        />
        <path d="M90 172Q210 92 340 140Q480 80 620 138Q760 90 920 172Z" fill="#8b967a" />
        {/* lake */}
        <path
          d="M34 178Q250 132 500 166Q760 134 968 180Q990 232 900 262Q640 232 500 262Q300 296 120 258Q20 232 34 178Z"
          fill="#9db7b6"
        />
        <path
          d="M120 194h60M230 224h74M392 190h48M610 214h82M760 190h60M520 236h44M178 244h40"
          stroke="#e4efee"
          strokeWidth="3"
          fill="none"
        />
        <path d="M642 188q28 16 62 0l-8-5h-46ZM668 183v-20l18 20Z" fill="#5a4a38" />
        {/* land, in washes */}
        <path
          d="M52 300Q90 244 230 268Q380 296 500 262Q640 230 790 254Q960 256 968 372Q990 506 868 574Q790 660 620 644Q500 678 372 642Q210 662 130 576Q20 502 52 300Z"
          fill="#bcb893"
          opacity="0.65"
        />
        <path
          d="M80 316Q130 262 260 292Q400 314 520 282Q660 254 800 276Q930 284 938 380Q956 490 850 550Q770 628 620 616Q500 646 380 614Q230 634 156 556Q56 478 80 316Z"
          fill="#d7d3b0"
        />
        {/* red earth paths */}
        <path
          d="M500 640Q486 560 420 524Q340 490 318 432M420 524Q520 500 540 430M420 524Q290 530 190 440M540 520Q680 540 742 440M600 526Q700 560 790 546"
          stroke="#c08f6c"
          strokeWidth="13"
          fill="none"
        />

        {palms.map(([x, y]) => (
          <Palm key={`${x}-${y}`} x={x} y={y} />
        ))}

        <RedHouse x={272} y={352} />
        <RedHouse x={376} y={374} />
        <RedHouse x={296} y={462} />

        {/* glass house */}
        <g transform="translate(540 372)">
          <ellipse cx="14" cy="52" rx="66" ry="11" fill="#524e46" opacity="0.25" />
          <path d="M-48 50 0-46 48 50Z" fill="#47443d" />
          <path d="M0-46 36-54 78 38 48 50Z" fill="#2e2e2a" />
          <path d="M-32 46 0-20 32 46Z" fill="#d2bda6" />
          <path d="M0-20V46M-16 14H16" stroke="#47443d" strokeWidth="2" />
          <path d="M-24 50h48l6 10h-60Z" fill="#e1cfbb" />
        </g>

        {/* villa on stilts */}
        <g transform="translate(160 346)">
          <ellipse cx="6" cy="58" rx="62" ry="14" fill="#a59f84" />
          <path d="M-34 24v34M-10 24v38M16 24v38M42 24v34" stroke="#6a5642" strokeWidth="3.5" />
          <path d="M-44-18H44V24H-44Z" fill="#e0c9a4" />
          <path d="M-52-18-40-36H48L56-18Z" fill="#7a5b45" />
          <path d="M-34-8h18v20h-18zM-8-8h18v20H-8zM18-8h18v20H18z" fill="#8fa9a8" />
          <path
            d="M-50 24H50M-50 14v10M50 14v10M-25 16v8M0 16v8M25 16v8"
            stroke="#6a5642"
            strokeWidth="2"
            fill="none"
          />
        </g>

        {/* rope course */}
        <g transform="translate(790 462)">
          <path d="M-70 22V-30M0 10V-44M70 22V-30" stroke="#6a5642" strokeWidth="6" />
          <path
            d="M-70-14Q-35 12 0-24Q35 12 70-14M-70 8Q-35 30 0-4Q35 30 70 8"
            stroke="#7b6a52"
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M-52 10v10M-34 14v10M-16 8v10M16 8v10M34 14v10M52 10v10"
            stroke="#a27f56"
            strokeWidth="7"
          />
        </g>

        {/* pool */}
        <g transform="translate(488 520)">
          <path d="M-66-22H58L72 24H-80Z" fill="#eee5d3" />
          <path d="M-54-14H50L60 16H-64Z" fill="#5f9aa5" />
          <path d="M-40-2h26M2 8h30M14-6h20" stroke="#bfe0e2" strokeWidth="3" />
          <path d="M-64 16h30M-60 10h24M-56 4h18" stroke="#d3c2a4" strokeWidth="3" />
        </g>

        {/* bonfire */}
        <g transform="translate(662 436)">
          <ellipse cx="0" cy="12" rx="52" ry="20" fill="#bfae8d" />
          <path d="M-16 18 16 8M-16 8 16 18" stroke="#6a5642" strokeWidth="6" />
          <path d="M0-30Q18-6 8 8Q0 16-8 8Q-18-6 0-30Z" fill="#d9763f" />
          <path d="M0-12Q9 0 4 8Q0 12-4 8Q-9 0 0-12Z" fill="#f5c46a" />
          <path d="M-48 4v14M48 4v14M-22-12h-14M22-12h14" stroke="#7b6249" strokeWidth="6" />
        </g>

        {/* stone steps */}
        <g transform="translate(250 520)" fill="#cfc7b6" stroke="#877f70">
          {[0, 1, 2, 3, 4].map((i) => (
            <path key={i} d={`M${i * 9} ${-i * 11}h40l5 8h-40Z`} />
          ))}
        </g>

        {mango.map(([x, y]) => (
          <Mango key={`${x}-${y}`} x={x} y={y} />
        ))}
      </g>

      <path
        d="M440 90q8-8 14 0q6-8 14 0M486 70q6-6 11 0q5-6 11 0M566 110q7-7 12 0q5-7 12 0"
        stroke="#4e4b43"
        fill="none"
        strokeWidth="1.6"
      />

      {/* compass */}
      <g transform="translate(934 616)" className="compass">
        <path d="M0-34 7-7 34 0 7 7 0 34-7 7-34 0-7-7Z" />
        <text textAnchor="middle" y="-40">
          N
        </text>
      </g>
    </svg>
  );
}
