import type { Theme } from "@fluentui/react-components";

export const flameElevation = {
  "light": {
    shadow2: "0px 1px 2px 0px rgba(0,0,0,0.14), 0px 0px 2px 0px rgba(0,0,0,0.12)",
    shadow4: "0px 2px 4px 0px rgba(0,0,0,0.14), 0px 0px 2px 0px rgba(0,0,0,0.12)",
    shadow8: "0px 4px 8px 0px rgba(0,0,0,0.14), 0px 0px 2px 0px rgba(0,0,0,0.12)",
    shadow16: "0px 8px 16px 0px rgba(0,0,0,0.14), 0px 0px 2px 0px rgba(0,0,0,0.12)",
    shadow28: "0px 14px 28px 0px rgba(0,0,0,0.24), 0px 0px 8px 0px rgba(0,0,0,0.2)",
    shadow64: "0px 32px 64px 0px rgba(0,0,0,0.24), 0px 0px 8px 0px rgba(0,0,0,0.2)",
  } satisfies Partial<Theme>,
  "dark": {
    shadow2: "0px 1px 2px 0px rgba(0,0,0,0.28), 0px 0px 2px 0px rgba(0,0,0,0.24)",
    shadow4: "0px 2px 4px 0px rgba(0,0,0,0.28), 0px 0px 2px 0px rgba(0,0,0,0.24)",
    shadow8: "0px 4px 8px 0px rgba(0,0,0,0.28), 0px 0px 2px 0px rgba(0,0,0,0.24)",
    shadow16: "0px 8px 16px 0px rgba(0,0,0,0.28), 0px 0px 2px 0px rgba(0,0,0,0.24)",
    shadow28: "0px 14px 28px 0px rgba(0,0,0,0.28), 0px 0px 8px 0px rgba(0,0,0,0.24)",
    shadow64: "0px 32px 64px 0px rgba(0,0,0,0.28), 0px 0px 8px 0px rgba(0,0,0,0.24)",
  } satisfies Partial<Theme>,
  "high-contrast": {
    shadow2: "none",
    shadow4: "none",
    shadow8: "none",
    shadow16: "none",
    shadow28: "none",
    shadow64: "none",
  } satisfies Partial<Theme>,
} as const;
// Merge after existing theme generation. Brand shadow tokens are not overridden.
