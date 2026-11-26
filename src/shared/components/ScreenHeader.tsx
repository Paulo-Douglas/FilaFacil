import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { ArrowLeft } from 'lucide-react-native';
import { colors, spacing, touchTarget, typography } from '@shared/design-system/tokens';

interface ScreenHeaderProps {
  title: string;
  subtitle?: string;
  onBack?: () => void;
  rightAction?: ReactNode;
  children?: ReactNode;
}

export function ScreenHeader({ title, subtitle, onBack, rightAction, children }: ScreenHeaderProps) {
  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <View style={styles.left}>
          {onBack ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Voltar"
              onPress={onBack}
              hitSlop={8}
              style={styles.backButton}
            >
              <ArrowLeft size={24} color={colors.white} />
            </Pressable>
          ) : null}
          <View style={styles.titleBlock}>
            <Text style={styles.title}>{title}</Text>
            {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
          </View>
        </View>
        {rightAction ? <View style={styles.right}>{rightAction}</View> : null}
      </View>
      {children ? <View style={styles.children}>{children}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.ink,
    paddingTop: 52,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  backButton: {
    minWidth: touchTarget.min,
    minHeight: touchTarget.min,
    justifyContent: 'center',
    marginRight: 4,
  },
  titleBlock: {
    flex: 1,
  },
  title: {
    fontFamily: typography.fontFamily.extrabold,
    fontSize: typography.size.h1,
    lineHeight: typography.lineHeight.h1,
    color: colors.white,
  },
  subtitle: {
    fontFamily: typography.fontFamily.medium,
    fontSize: typography.size.label,
    lineHeight: typography.lineHeight.label,
    color: colors.inkOnDark,
    marginTop: 4,
  },
  right: {
    marginLeft: 12,
  },
  children: {
    marginTop: spacing.lg,
  },
});
