import { Check, Store, UserRound } from 'lucide-react-native';
import { type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { UserRole } from '@shared/api/types';
import { border, colors, radius, shadow, spacing, typography } from '@shared/design-system/tokens';
import { HardShadow } from './HardShadow';

interface RoleSelectorProps {
  value: UserRole | null;
  onChange: (role: UserRole) => void;
}

interface RoleOption {
  role: UserRole;
  title: string;
  description: string;
  icon: ReactNode;
}

const options: RoleOption[] = [
  {
    role: 'cliente',
    title: 'Sou cliente',
    description: 'Entro em filas pelo celular',
    icon: <UserRound size={22} color={colors.ink} />,
  },
  {
    role: 'responsavel',
    title: 'Sou responsável por uma fila',
    description: 'Gerencio filas de um estabelecimento',
    icon: <Store size={22} color={colors.ink} />,
  },
];

export function RoleSelector({ value, onChange }: RoleSelectorProps) {
  return (
    <View accessibilityRole="radiogroup" style={styles.group}>
      {options.map((option) => {
        const isSelected = value === option.role;
        const strokeColor = isSelected ? colors.primary : colors.ink;

        return (
          <HardShadow
            key={option.role}
            offset={shadow.small}
            radius={radius.cardSm}
            borderColor={strokeColor}
          >
            <Pressable
              accessibilityRole="radio"
              accessibilityState={{ checked: isSelected }}
              accessibilityLabel={`${option.title}. ${option.description}`}
              onPress={() => onChange(option.role)}
              style={[
                styles.option,
                {
                  borderColor: strokeColor,
                  backgroundColor: isSelected ? colors.primarySoft : colors.card,
                },
              ]}
            >
              <View style={styles.icon}>{option.icon}</View>
              <View style={styles.text}>
                <Text style={styles.title}>{option.title}</Text>
                <Text style={styles.description}>{option.description}</Text>
              </View>
              {isSelected ? (
                <View style={styles.check}>
                  <Check size={16} color={colors.primary} strokeWidth={3} />
                </View>
              ) : null}
            </Pressable>
          </HardShadow>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  group: {
    gap: spacing.sm,
  },
  option: {
    minHeight: 64,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    borderWidth: border.width,
    borderRadius: radius.cardSm,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  icon: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    flex: 1,
  },
  title: {
    fontFamily: typography.fontFamily.bold,
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.ink,
  },
  description: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.size.label,
    lineHeight: typography.lineHeight.label,
    color: colors.muted,
  },
  check: {
    width: 24,
    height: 24,
    borderRadius: radius.pill,
    borderWidth: border.thin,
    borderColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
