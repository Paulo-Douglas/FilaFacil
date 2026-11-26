import { StyleSheet, Text, View } from 'react-native';
import { border, colors, radius, typography } from '@shared/design-system/tokens';

interface AvatarProps {
  name: string;
  size?: number;
}

function getInitial(name: string): string {
  const trimmed = name.trim();
  if (!trimmed) return '?';
  return trimmed.charAt(0).toUpperCase();
}

export function Avatar({ name, size = 48 }: AvatarProps) {
  const initial = getInitial(name);

  return (
    <View
      accessibilityRole="image"
      accessibilityLabel={`Avatar de ${name}`}
      style={[
        styles.avatar,
        {
          width: size,
          height: size,
          borderRadius: radius.pill,
        },
      ]}
    >
      <Text style={[styles.initial, { fontSize: Math.max(16, Math.round(size * 0.4)) }]}>{initial}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  avatar: {
    backgroundColor: colors.primary,
    borderWidth: border.width,
    borderColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  initial: {
    fontFamily: typography.fontFamily.extrabold,
    color: colors.white,
  },
});
