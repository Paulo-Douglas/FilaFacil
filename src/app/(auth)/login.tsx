import { useRouter } from 'expo-router';
import { Globe, Lock, Mail } from 'lucide-react-native';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Badge } from '@shared/components/Badge';
import { BubbleCard } from '@shared/components/BubbleCard';
import { Button } from '@shared/components/Button';
import { DottedBackground } from '@shared/components/DottedBackground';
import { FormError } from '@shared/components/FormError';
import { HardShadow } from '@shared/components/HardShadow';
import { Logo } from '@shared/components/Logo';
import { TextField } from '@shared/components/TextField';
import { useLoginForm } from '@shared/hooks/useLoginForm';
import { border, colors, radius, shadow, spacing, touchTarget, typography } from '@shared/design-system/tokens';

function GoogleVisualButton() {
  return (
    <HardShadow offset={shadow.button} radius={radius.button} borderColor={colors.ink}>
      <View style={styles.googleButton}>
        <Globe size={20} color={colors.ink} />
        <Text style={styles.googleLabel}>Entrar com Google</Text>
      </View>
    </HardShadow>
  );
}

export default function LoginScreen() {
  const router = useRouter();
  const form = useLoginForm();

  const handleSubmit = async () => {
    const signedIn = await form.submit();
    if (signedIn) {
      router.replace('/(tabs)');
    }
  };

  return (
    <DottedBackground>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.logo}>
            <Logo size="sm" />
          </View>

          <BubbleCard>
            <Badge label="ACESSO" variant="primary" />
            <Text style={styles.title}>Entre no FilaFácil</Text>
            <Text style={styles.subtitle}>Acompanhe sua vez de onde estiver.</Text>

            <View style={styles.fields}>
              <TextField
                label="E-mail"
                value={form.email}
                onChangeText={form.setEmail}
                placeholder="voce@email.com"
                error={form.emailError}
                icon={<Mail size={20} color={colors.muted} />}
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
              />
              <TextField
                label="Senha"
                value={form.password}
                onChangeText={form.setPassword}
                placeholder="Sua senha"
                error={form.passwordError}
                icon={<Lock size={20} color={colors.muted} />}
                secureTextEntry
                autoComplete="password"
              />
              <Text style={styles.forgotPassword}>Esqueci minha senha</Text>
            </View>

            {form.submitError ? <FormError message={form.submitError} /> : null}

            <View style={styles.primaryAction}>
              <Button
                label="Entrar"
                onPress={handleSubmit}
                disabled={!form.canSubmit}
                loading={form.isSubmitting}
              />
            </View>

            <View style={styles.divider}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>ou</Text>
              <View style={styles.dividerLine} />
            </View>

            <GoogleVisualButton />

            <View style={styles.signUpRow}>
              <Text style={styles.signUpText}>Ainda não tem conta? </Text>
              <Pressable
                accessibilityRole="link"
                accessibilityLabel="Criar conta. Ir para o cadastro"
                onPress={() => router.push('/(auth)/cadastro')}
                style={styles.signUpLinkHit}
              >
                <Text style={styles.signUpLink}>Criar conta</Text>
              </Pressable>
            </View>
          </BubbleCard>
        </ScrollView>
      </KeyboardAvoidingView>
    </DottedBackground>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  scroll: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    paddingBottom: spacing.xxxl,
  },
  logo: {
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  title: {
    fontFamily: typography.fontFamily.extrabold,
    fontSize: typography.size.h1,
    lineHeight: typography.lineHeight.h1,
    letterSpacing: typography.letterSpacing.tight,
    color: colors.ink,
    marginTop: spacing.sm,
  },
  subtitle: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.muted,
    marginTop: spacing.xxs,
  },
  fields: {
    marginTop: spacing.xl,
    gap: spacing.md,
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    fontFamily: typography.fontFamily.semibold,
    fontSize: typography.size.label,
    lineHeight: typography.lineHeight.label,
    color: colors.primary,
  },
  primaryAction: {
    marginTop: spacing.lg,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginVertical: spacing.lg,
  },
  dividerLine: {
    flex: 1,
    height: border.thin,
    backgroundColor: colors.border,
  },
  dividerText: {
    fontFamily: typography.fontFamily.medium,
    fontSize: typography.size.caption,
    color: colors.muted,
  },
  googleButton: {
    minHeight: touchTarget.button,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    borderWidth: border.width,
    borderColor: colors.ink,
    borderRadius: radius.button,
    backgroundColor: colors.card,
  },
  googleLabel: {
    fontFamily: typography.fontFamily.bold,
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.ink,
  },
  signUpRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flexWrap: 'wrap',
    marginTop: spacing.lg,
  },
  signUpText: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.muted,
  },
  signUpLinkHit: {
    minHeight: touchTarget.min,
    justifyContent: 'center',
  },
  signUpLink: {
    fontFamily: typography.fontFamily.bold,
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.primary,
    textDecorationLine: 'underline',
  },
});
