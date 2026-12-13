const shapes = {
  arrow: "M4 12h15m-6-6 6 6-6 6",
  diagonal: "M6 18 18 6M7 6h11v11",
  down: "m6 9 6 6 6-6",
  flask: "M9 3h6m-5 0v7l-5.4 8.1A1.8 1.8 0 0 0 6.1 21h11.8a1.8 1.8 0 0 0 1.5-2.9L14 10V3M8 15h8",
  tubes: "M3 3h8M5 3v14a2 2 0 0 0 4 0V3M13 3h8m-6 0v14a2 2 0 0 0 4 0V3M5 11h4m6 3h4",
  atom: "M20 12c0 2.2-3.6 4-8 4s-8-1.8-8-4 3.6-4 8-4 8 1.8 8 4ZM8 5c1.9-1.1 5.2 1.1 7.4 5s2.5 7.9.6 9-5.2-1.1-7.4-5S6.1 6.1 8 5Zm8 0c1.9 1.1 1.6 5.1-.6 9s-5.5 6.1-7.4 5-1.6-5.1.6-9 5.5-6.1 7.4-5ZM12 12h.01",
  temp: "M10 14.8V5a2 2 0 0 1 4 0v9.8a4 4 0 1 1-4 0ZM12 11v6m0 0h.01",
  bolt: "m13 2-8 12h6l-1 8 9-12h-6l1-8Z",
  grid: "M4 4h6v6H4zm10 0h6v6h-6zM4 14h6v6H4zm10 0h6v6h-6z",
  activity: "M3 12h4l3-7 4 14 3-7h4",
  home: "m3 10 9-7 9 7v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Zm6 11v-7h6v7",
  bottle: "M9 3h6M10 3v5l-3 3v8a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-8l-3-3V3m-7 10h10",
  tool: "M4 20h16M8 20V5m0 4h9m-3-5v10a2 2 0 0 0 4 0V4m-5 0h6",
  history: "M3 12a9 9 0 1 1 2.4 6.1M3 6v6h6m3-5v5l4 2",
  shield: "M12 22s7-3.6 7-10V5l-7-3-7 3v7c0 6.4 7 10 7 10Zm-3-10 2 2 4-4",
  plus: "M12 5v14M5 12h14",
  check: "m5 12 4 4L19 6",
  play: "m8 5 12 7-12 7V5Z",
  expand: "M8 4H4v4m12-4h4v4M4 16v4h4m12-4v4h-4",
  rotate: "M3 11a9 9 0 1 1 2.7 7.4M3 5v6h6",
  drop: "M12 2C9 7 5 10 5 14a7 7 0 0 0 14 0c0-4-4-7-7-12Zm-4 13a4 4 0 0 0 3 3",
  file: "M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6",
  sparkles:
    "M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5L12 2Zm7 0v4m-2-2h4M4 19v3m-1.5-1.5h3",
  users:
    "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-3.9M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm4-4a4 4 0 0 1 0 8",
  close: "m6 6 12 12M18 6 6 18",
  menu: "M4 6h16M4 12h16M4 18h16",
  sun: "M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4m0-14.2-1.4 1.4M6.3 17.7l-1.4 1.4M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0Z",
  moon: "M20.9 13.35A9 9 0 1 1 10.65 3.1 7 7 0 0 0 20.9 13.35Z",
  book: "M12 6c-2-2-5-3-9-2v14c4-1 7 0 9 2 2-2 5-3 9-2V4c-4-1-7 0-9 2Zm0 0v14",
  sliders: "M4 6h16M4 12h16M4 18h16M9 4v4m6 2v4m-5 2v4",
  info: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Zm-10-1v6m0-10h.01",
  particles:
    "M12 2v.01M20 6v.01M22 14v.01M17 21v.01M8 21v.01M2 14v.01M4 6v.01M12 8v.01M17 12v.01M12 16v.01M7 12v.01M15 5v.01M9 5v.01M19 17v.01M5 17v.01M12 12v.01",
};

export type IconName = keyof typeof shapes;

export default function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={shapes[name]} />
    </svg>
  );
}
