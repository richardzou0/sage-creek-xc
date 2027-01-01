import type { CSSProperties } from "react";

// Spread onto an element to fade it up as it scrolls into view.
// `i` staggers items in a row (90ms each).
export const reveal = (i = 0) => ({
  "data-reveal": "",
  style: { "--i": i } as CSSProperties,
});
