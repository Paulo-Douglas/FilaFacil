import { StyleSheet, Text, View } from 'react-native';
import { Clock } from 'lucide-react-native';
import { border, colors, radius, typography } from '@shared/design-system/tokens';

type LogoSize = 'sm' | 'md';

interface LogoProps {
  size?: LogoSize;
}

const sizeConfig: Record<LogoSize, { box: number; icon: number; fontSize: number; gap: number }> = {
  sm: { box: 36, icon: 20, fontSize: 24, gap: 8 },
  md: { box: 48, icon: 28, fontSize: 32, gap: 12 },
};

export function Logo({ size = 'md' }: LogoProps) {
  const config = sizeConfig[size];

  return (
    <View style={[styles.container, { gap: config.gap }]}>
      <View
        style={[
          styles.iconBox,
          {
            width: config.box,
            height: config.box,
            borderRadius: radius.icon,
          },
        ]}
      >
        <Clock size={config.icon} color={colors.white} strokeWidth={2.5} />
      </View>
      <Text style={[styles.text, { fontSize: config.fontSize, lineHeight: config.fontSize + 4 }]}>FilaFácil</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBox: {
    backgroundColor: colors.primary,
    borderWidth: border.width,
    borderColor: colors.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontFamily: typography.fontFamily.extrabold,
    color: colors.ink,
    letterSpacing: typography.letterSpacing.tight,
  },
});
