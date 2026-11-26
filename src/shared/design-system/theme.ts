import { border, colors, radius, shadow, spacing, touchTarget, typography } from './tokens';

export const theme = {
  colors,
  typography,
  spacing,
  radius,
  border,
  shadow,
  touchTarget,
} as const;

export type Theme = typeof theme;
