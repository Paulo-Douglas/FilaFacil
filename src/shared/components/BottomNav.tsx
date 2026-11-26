import type { UserRole } from '@shared/api/types';
import { border, colors, spacing, touchTarget, typography } from '@shared/design-system/tokens';
import { Home, List, User } from 'lucide-react-native';
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

interface TabRoute {
  key: string;
  name: string;
}

interface BottomNavProps {
  state: { routes: TabRoute[]; index: number };
  navigateToTab: (key: string) => void;
  role: UserRole | null;
  insets?: { bottom: number } | null;
}

interface TabItem {
  name: string;
  label: string;
  icon: (color: string, strokeWidth: number) => ReactNode;
}

export function BottomNav({ state, navigateToTab, role, insets }: BottomNavProps) {
  const items: TabItem[] = [
    {
      name: 'index',
      label: 'Início',
      icon: (color, strokeWidth) => <Home size={22} color={color} strokeWidth={strokeWidth} />,
    },
    {
      name: 'filas',
      label: role === 'cliente' ? 'Minhas Filas' : 'Filas',
      icon: (color, strokeWidth) => <List size={22} color={color} strokeWidth={strokeWidth} />,
    },
    {
      name: 'perfil',
      label: 'Perfil',
      icon: (color, strokeWidth) => <User size={22} color={color} strokeWidth={strokeWidth} />,
    },
  ];

  return (
    <View
      accessibilityRole="tablist"
      style={[styles.container, { paddingBottom: insets?.bottom ?? 0 }]}
    >
      {state.routes.map((route, index) => {
        const item = items.find((candidate) => candidate.name === route.name);
        if (!item) {
          return null;
        }
        const focused = state.index === index;
        const tint = focused ? colors.primary : colors.ink;

        return (
          <Pressable
            key={route.key}
            accessibilityRole="tab"
            accessibilityState={{ selected: focused }}
            accessibilityLabel={item.label}
            onPress={() => navigateToTab(route.key)}
            style={styles.tab}
          >
            {item.icon(tint, focused ? 2.5 : 2)}
            <Text
              style={[
                styles.label,
                {
                  color: tint,
                  fontFamily: focused
                    ? typography.fontFamily.bold
                    : typography.fontFamily.semibold,
                },
              ]}
            >
              {item.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    borderTopWidth: border.width,
    borderTopColor: colors.ink,
  },
  tab: {
    flex: 1,
    minHeight: touchTarget.min,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingVertical: spacing.xs,
  },
  label: {
    fontSize: typography.size.label,
    lineHeight: typography.lineHeight.label,
  },
});
