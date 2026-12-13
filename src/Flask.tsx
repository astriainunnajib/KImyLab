import { useId } from "react";
import type { Experiment } from "./chemistry";

const outline =
  "M103 50h74v66c0 12 5 21 12 33l46 80c10 18-1 38-22 38H67c-21 0-32-20-22-38l46-80c7-12 12-21 12-33Z";
const spots = [
  [82, 232, 3],
  [109, 219, 5],
  [136, 241, 3],
  [149, 213, 4.5],
  [172, 231, 6],
  [207, 240, 3],
  [191, 211, 3],
  [119, 252, 2],
  [159, 251, 2],
  [95, 247, 2],
  [126, 229, 2],
  [200, 222, 2],
];

export default function Flask({
  experiment,
  progress,
  volume,
  filled,
}: {
  experiment?: Experiment;
  progress: number;
  volume: number;
  filled: boolean;
}) {
  const id = useId();
  const tint = progress > 0.14 ? (experiment?.color ?? "#38e8ff") : "#38e8ff";
  const surface = filled ? 211 - volume * 0.26 : 273;
  const gas = experiment?.id === "eksoterm" && progress > 0;
  const sediment = experiment?.id === "endapan" && progress > 0;
  return (
    <svg
      className="flask-svg"
      viewBox="0 0 280 312"
      role="img"
      aria-label="Visualisasi labu Erlenmeyer"
    >
      <defs>
        <clipPath id={`${id}-clip`}>
          <path d={outline} />
        </clipPath>
        <linearGradient id={`${id}-glass`} x2="1" y2="0" gradientUnits="objectBoundingBox">
          <stop stopColor="#315776" stopOpacity=".65" />
          <stop offset=".22" stopColor="#143e58" stopOpacity=".15" />
          <stop offset=".65" stopColor="#173551" stopOpacity=".25" />
          <stop offset="1" stopColor="#569ec2" stopOpacity=".45" />
        </linearGradient>
        <linearGradient id={`${id}-rim`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#dcfcff" />
          <stop offset=".46" stopColor="#6ac5e9" />
          <stop offset=".75" stopColor="#2f6c9e" />
          <stop offset="1" stopColor="#93d9f8" />
        </linearGradient>
        <linearGradient id={`${id}-liquid`} x2=".28" y2="1">
          <stop stopColor="var(--liquid)" />
          <stop offset=".52" stopColor="var(--liquid)" stopOpacity=".63" />
          <stop offset="1" stopColor="#1447a2" stopOpacity=".73" />
        </linearGradient>
        <radialGradient id={`${id}-halo`}>
          <stop stopColor="var(--liquid)" stopOpacity=".27" />
          <stop offset="1" stopColor="var(--liquid)" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-bubble`} cx=".32" cy=".26" r=".72">
          <stop stopColor="#effdff" stopOpacity=".95" />
          <stop offset=".35" stopColor="var(--liquid)" stopOpacity=".64" />
          <stop offset=".78" stopColor="var(--liquid)" stopOpacity=".12" />
          <stop offset="1" stopColor="#b39fff" stopOpacity=".65" />
        </radialGradient>
      </defs>
      <g style={{ "--liquid": tint } as React.CSSProperties} className="flask-color">
        <ellipse
          cx="140"
          cy="247"
          rx="138"
          ry="63"
          fill={`url(#${id}-halo)`}
          opacity={filled ? 1 : 0.25}
        />
        <ellipse
          cx="140"
          cy="277"
          rx="104"
          ry="15"
          fill="none"
          stroke="#51dfff"
          strokeOpacity=".2"
        />
        <ellipse
          cx="140"
          cy="277"
          rx="137"
          ry="23"
          fill="none"
          stroke="#51dfff"
          strokeOpacity=".23"
          strokeDasharray="2 5"
        />
        <ellipse cx="140" cy="278" rx="78" ry="6" fill="var(--liquid)" opacity=".22" />
        <path d={outline} fill={`url(#${id}-glass)`} />
        <g clipPath={`url(#${id}-clip)`}>
          <g className="liquid-level" style={{ transform: `translateY(${surface}px)` }}>
            <path
              d="M34 3C65-15 93-19 140-8c39 9 75 6 107-1v124H34Z"
              fill="var(--liquid)"
              opacity=".43"
            />
            <path
              d="M34 5c43-23 66 15 111 9 43-5 66-24 102-12v117H34Z"
              fill={`url(#${id}-liquid)`}
            />
            <path
              d="M34 5c43-23 66 15 111 9 43-5 66-24 102-12"
              stroke="#d7fcff"
              strokeOpacity=".7"
              strokeWidth="1.4"
              fill="none"
            />
          </g>
          {filled &&
            spots
              .slice(0, gas ? 12 : 8)
              .map(([x, y, r], i) => (
                <circle
                  key={x}
                  className={gas ? "flask-bubble vigorous" : "flask-bubble"}
                  cx={x}
                  cy={y}
                  r={r}
                  fill={`url(#${id}-bubble)`}
                  style={{ animationDelay: `${i * -0.31}s` }}
                />
              ))}
          {sediment &&
            Array.from({ length: 30 }, (_, i) => (
              <circle
                key={i}
                className="precipitate"
                cx={63 + ((i * 37) % 153)}
                cy={253 + ((i * 7) % 13)}
                r={1 + (i % 3) * 0.55}
                fill="#eeffff"
                style={{ animationDelay: `${(i % 8) * 0.09}s` }}
              />
            ))}
          <path
            d="M114 66v51c0 13-3 23-9 34l-41 74c-5 9-6 17-2 23"
            fill="none"
            stroke="#e9fbff"
            strokeWidth="4"
            strokeLinecap="round"
            opacity=".31"
          />
          <path
            d="M181 163l38 68c7 13 4 21-8 26H75"
            fill="none"
            stroke="#d1f4ff"
            strokeWidth="2"
            strokeLinecap="round"
            opacity=".25"
          />
        </g>
        <path d={outline} fill="none" stroke={`url(#${id}-rim)`} strokeWidth="2" />
        <rect
          x="95"
          y="39"
          width="90"
          height="14"
          rx="7"
          fill="#12334d"
          stroke={`url(#${id}-rim)`}
          strokeWidth="2"
        />
        <path
          d="M102 43h70"
          stroke="#b3edff"
          strokeOpacity=".7"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M174 174h17m-13 13h20m-16 13h25m-20 13h26"
          stroke="#cef7ff"
          strokeOpacity=".6"
          strokeWidth="1.1"
        />
        <path
          d="M41 123h11m-5.5-5.5v11M219 93h12m-6-6v12M238 153h7m-3.5-3.5v7"
          stroke="#a3ebff"
          strokeOpacity=".63"
        />
        <circle cx="70" cy="151" r="2.5" fill="#61dcff" opacity=".46" />
        <circle cx="207" cy="70" r="2" fill="#a894ff" opacity=".73" />
      </g>
    </svg>
  );
}
