export const colors = {
  bg: '#FAFAF7',
  ink: '#172033',
  card: '#FFFFFF',
  primary: '#2563EB',
  primarySoft: '#DBEAFE',
  success: '#16A34A',
  successSoft: '#DCFCE7',
  warning: '#FBBF24',
  warningSoft: '#FEF9C3',
  warningText: '#92400E',
  danger: '#DC2626',
  dangerSoft: '#FEE2E2',
  muted: '#6B7280',
  mutedSoft: '#F3F4F6',
  disabled: '#9CA3AF',
  border: '#D1D5DB',
  inkOnDark: '#94A3B8',
  white: '#FFFFFF',
  overlay: 'rgba(23, 32, 51, 0.65)',
} as const;

export const typography = {
  fontFamily: {
    regular: 'Inter_400Regular',
    medium: 'Inter_500Medium',
    semibold: 'Inter_600SemiBold',
    bold: 'Inter_700Bold',
    extrabold: 'Inter_800ExtraBold',
  },
  size: {
    badge: 12,
    caption: 12,
    label: 14,
    body: 16,
    titleCard: 18,
    h2: 24,
    h1: 28,
    display: 60,
  },
  lineHeight: {
    badge: 16,
    caption: 16,
    label: 20,
    body: 24,
    titleCard: 24,
    h2: 32,
    h1: 36,
    display: 68,
  },
  letterSpacing: {
    tight: -0.5,
    normal: 0,
    wide: 0.5,
    badge: 0.8,
  },
} as const;

export const spacing = {
  xxs: 4,
  xs: 8,
  sm: 12,
  md: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
  xxxl: 40,
  huge: 48,
} as const;

export const radius = {
  badge: 8,
  input: 12,
  icon: 12,
  button: 14,
  cardSm: 16,
  card: 20,
  pill: 999,
} as const;

export const border = {
  width: 2,
  thin: 1,
} as const;

export const shadow = {
  card: 6,
  button: 4,
  small: 3,
} as const;

export const touchTarget = {
  min: 48,
  button: 52,
} as const;
