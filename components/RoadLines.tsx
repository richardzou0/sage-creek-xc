// Winding course line drawn behind dark sections
export function RoadLines({ variant = "join" }: { variant?: "join" | "quote" }) {
  if (variant === "quote") {
    return (
      <svg aria-hidden="true" viewBox="0 0 1440 700" preserveAspectRatio="xMidYMid slice" className="pointer-events-none absolute inset-0 h-full w-full">
        <path d="M-40 560 C 180 420, 300 640, 520 520 S 820 200, 1000 330 S 1260 620, 1480 380" fill="none" stroke="#2B2B2B" strokeWidth="3" strokeDasharray="2 14" strokeLinecap="round" />
        <path d="M-40 600 C 200 470, 320 690, 540 560 S 840 240, 1020 370 S 1280 660, 1480 420" fill="none" stroke="#1F1F1F" strokeWidth="60" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg aria-hidden="true" viewBox="0 0 1440 640" preserveAspectRatio="xMidYMid slice" className="pointer-events-none absolute inset-0 h-full w-full">
      <path d="M1500 120 C 1240 260, 1180 40, 960 170 S 700 520, 520 430 S 200 300, -60 520" fill="none" stroke="#1F1F1F" strokeWidth="60" strokeLinecap="round" />
      <path d="M1500 80 C 1240 220, 1180 0, 960 130 S 700 480, 520 390 S 200 260, -60 480" fill="none" stroke="#2B2B2B" strokeWidth="3" strokeDasharray="2 14" strokeLinecap="round" />
    </svg>
  );
}
