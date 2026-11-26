import Svg, { Circle, Line, Path, Rect } from 'react-native-svg';
import { colors } from '@shared/design-system/tokens';

/** Ilustração vetorial simples da etapa de entrada: pessoas, celular e senha. */
export function AuthIllustration() {
  return (
    <Svg width="100%" height={176} viewBox="0 0 320 176" fill="none" accessible={false}>
      <Circle cx="160" cy="88" r="78" fill={colors.primarySoft} />

      <Circle cx="46" cy="60" r="16" fill={colors.card} stroke={colors.ink} strokeWidth={2} />
      <Path d="M22 122c0-18 11-30 24-30s24 12 24 30" fill={colors.card} stroke={colors.ink} strokeWidth={2} />
      <Circle cx="274" cy="60" r="16" fill={colors.card} stroke={colors.ink} strokeWidth={2} />
      <Path d="M250 122c0-18 11-30 24-30s24 12 24 30" fill={colors.card} stroke={colors.ink} strokeWidth={2} />

      <Rect x="112" y="16" width="96" height="148" rx="14" fill={colors.card} stroke={colors.ink} strokeWidth={2} />
      <Rect x="124" y="34" width="72" height="100" rx="8" fill={colors.primarySoft} />
      <Rect x="134" y="52" width="52" height="36" rx="8" fill={colors.card} stroke={colors.primary} strokeWidth={2} />
      <Line x1="144" y1="64" x2="176" y2="64" stroke={colors.primary} strokeWidth={3} strokeLinecap="round" />
      <Line x1="144" y1="76" x2="166" y2="76" stroke={colors.primary} strokeWidth={3} strokeLinecap="round" />
      <Path d="M150 104l8 8 16-18" stroke={colors.success} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
      <Line x1="140" y1="144" x2="180" y2="144" stroke={colors.ink} strokeWidth={3} strokeLinecap="round" />

      <Circle cx="78" cy="128" r="13" fill={colors.successSoft} stroke={colors.success} strokeWidth={2} />
      <Path d="M72 128l4 4 8-9" stroke={colors.success} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}
