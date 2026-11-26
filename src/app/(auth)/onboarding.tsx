import { useRouter } from 'expo-router';
import { ArrowRight } from 'lucide-react-native';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { AuthIllustration } from '@shared/components/AuthIllustration';
import { Button } from '@shared/components/Button';
import { DottedBackground } from '@shared/components/DottedBackground';
import { Logo } from '@shared/components/Logo';
import { colors, spacing, touchTarget, typography } from '@shared/design-system/tokens';

export default function OnboardingScreen() {
  const router = useRouter();

  return (
    <DottedBackground>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Logo size="md" />
        <AuthIllustration />
        <Text style={styles.title}>Sua vez, sem precisar esperar no local.</Text>
        <Text style={styles.subtitle}>Entre na fila pelo celular e acompanhe tudo em tempo real.</Text>

        <View style={styles.actions}>
          <Button
            label="Começar"
            onPress={() => router.push('/(auth)/cadastro')}
            icon={<ArrowRight size={20} color={colors.white} />}
          />
          <Pressable
            accessibilityRole="link"
            accessibilityLabel="Já tenho uma conta. Ir para o login"
            onPress={() => router.push('/(auth)/login')}
            style={styles.link}
          >
            <Text style={styles.linkText}>Já tenho uma conta</Text>
          </Pressable>
        </View>
      </ScrollView>
    </DottedBackground>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xxxl,
  },
  title: {
    fontFamily: typography.fontFamily.extrabold,
    fontSize: typography.size.h1,
    lineHeight: typography.lineHeight.h1,
    letterSpacing: typography.letterSpacing.tight,
    color: colors.ink,
    textAlign: 'center',
    marginTop: spacing.xl,
  },
  subtitle: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.muted,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
  actions: {
    marginTop: spacing.xxxl,
  },
  link: {
    minHeight: touchTarget.min,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.xs,
  },
  linkText: {
    fontFamily: typography.fontFamily.semibold,
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.primary,
    textDecorationLine: 'underline',
  },
});
