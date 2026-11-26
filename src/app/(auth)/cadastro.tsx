import { useRouter } from 'expo-router';
import { Lock, Mail, ShieldCheck, UserRound } from 'lucide-react-native';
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
import { Logo } from '@shared/components/Logo';
import { RoleSelector } from '@shared/components/RoleSelector';
import { TextField } from '@shared/components/TextField';
import { useCadastroForm } from '@shared/hooks/useCadastroForm';
import { colors, spacing, touchTarget, typography } from '@shared/design-system/tokens';

export default function CadastroScreen() {
  const router = useRouter();
  const form = useCadastroForm();

  const handleSubmit = async () => {
    const result = await form.submit();
    if (result === 'signed-in') {
      router.replace('/(tabs)');
      return;
    }
    if (result === 'needs-establishment') {
      router.push('/(auth)/estabelecimento');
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
            <Badge label="CADASTRO" variant="primary" />
            <Text style={styles.title}>Criar conta</Text>
            <Text style={styles.subtitle}>Comece agora a acompanhar suas filas.</Text>

            <View style={styles.fields}>
              <TextField
                label="Nome completo"
                value={form.name}
                onChangeText={form.setName}
                placeholder="Seu Nome"
                error={form.nameError}
                icon={<UserRound size={20} color={colors.muted} />}
                autoComplete="name"
              />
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
                placeholder="Mínimo de 8 caracteres"
                error={form.passwordError}
                icon={<Lock size={20} color={colors.muted} />}
                secureTextEntry
                autoComplete="password"
              />
              <TextField
                label="Confirmar senha"
                value={form.confirmPassword}
                onChangeText={form.setConfirmPassword}
                placeholder="Repita sua senha"
                error={form.confirmPasswordError}
                icon={<ShieldCheck size={20} color={colors.muted} />}
                secureTextEntry
                autoComplete="password"
              />
            </View>

            <Text style={styles.roleTitle}>Como você quer usar o FilaFácil?</Text>
            <RoleSelector value={form.role} onChange={form.setRole} />
            {form.roleError ? <FormError message={form.roleError} /> : null}
            {form.submitError ? <FormError message={form.submitError} /> : null}

            <View style={styles.primaryAction}>
              <Button
                label="Continuar"
                onPress={handleSubmit}
                disabled={!form.canSubmit}
                loading={form.isSubmitting}
              />
            </View>

            <View style={styles.loginRow}>
              <Text style={styles.loginText}>Já tem conta? </Text>
              <Pressable
                accessibilityRole="link"
                accessibilityLabel="Entrar. Ir para o login"
                onPress={() => router.push('/(auth)/login')}
                style={styles.loginLinkHit}
              >
                <Text style={styles.loginLink}>Entrar</Text>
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
  roleTitle: {
    fontFamily: typography.fontFamily.bold,
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.ink,
    marginTop: spacing.xl,
    marginBottom: spacing.sm,
  },
  primaryAction: {
    marginTop: spacing.lg,
  },
  loginRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.lg,
  },
  loginText: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.muted,
  },
  loginLinkHit: {
    minHeight: touchTarget.min,
    justifyContent: 'center',
  },
  loginLink: {
    fontFamily: typography.fontFamily.bold,
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.primary,
    textDecorationLine: 'underline',
  },
});
