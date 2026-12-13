import { useRouter } from 'expo-router';
import { CheckCircle, Hash } from 'lucide-react-native';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors, spacing, typography } from '@shared/design-system/tokens';
import { useJoinQueue } from '@shared/hooks/useJoinQueue';
import { BubbleCard } from './BubbleCard';
import { Button } from './Button';
import { FormError } from './FormError';
import { TextField } from './TextField';

/** Campo do código da fila, entrada e senha recebida. */
export function JoinQueue() {
  const router = useRouter();
  const form = useJoinQueue();
  const { joined } = form;

  if (joined) {
    return (
      <ScrollView contentContainerStyle={styles.success} showsVerticalScrollIndicator={false}>
        <BubbleCard>
          <View accessibilityRole="alert" style={styles.successContent}>
            <CheckCircle size={36} color={colors.success} />
            <Text style={styles.successTitle}>
              {joined.ticket ? `Pronto! Sua senha é ${joined.ticket}` : 'Pronto! Você entrou na fila'}
            </Text>
            <Text style={styles.successText}>{`${joined.establishmentName} · ${joined.name}`}</Text>
          </View>
          <View style={styles.actions}>
            <Button
              label="Ver acompanhamento"
              onPress={() =>
                router.replace({ pathname: '/fila/[id]', params: { id: joined.id } })
              }
            />
            <Button label="Voltar" variant="secondary" onPress={() => router.back()} />
          </View>
        </BubbleCard>
      </ScrollView>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <BubbleCard>
          <View style={styles.fields}>
            <Text style={styles.hint}>
              Peça o código ao estabelecimento. Ele tem 6 letras e números.
            </Text>
            <TextField
              label="Código da fila"
              value={form.code}
              onChangeText={form.setCode}
              placeholder="Ex.: K7M2PQ"
              autoCapitalize="characters"
              autoCorrect={false}
              error={form.codeError}
              icon={<Hash size={20} color={colors.muted} />}
            />
            {form.joinError ? <FormError message={form.joinError} /> : null}
          </View>
          <View style={styles.actions}>
            <Button
              label="Entrar na fila"
              onPress={() => void form.submit()}
              disabled={!form.canSubmit}
              loading={form.isJoining}
            />
          </View>
        </BubbleCard>
      </ScrollView>
    </KeyboardAvoidingView>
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
  fields: {
    gap: spacing.md,
  },
  hint: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.muted,
  },
  success: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: spacing.lg,
  },
  successContent: {
    alignItems: 'center',
    gap: spacing.xs,
  },
  successTitle: {
    fontFamily: typography.fontFamily.extrabold,
    fontSize: typography.size.h2,
    lineHeight: typography.lineHeight.h2,
    color: colors.ink,
    textAlign: 'center',
  },
  successText: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.muted,
    textAlign: 'center',
  },
  actions: {
    gap: spacing.sm,
    marginTop: spacing.xl,
  },
});
