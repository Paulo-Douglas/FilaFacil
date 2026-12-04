import { useRouter } from 'expo-router';
import { CheckCircle, ClipboardList, List, Timer } from 'lucide-react-native';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors, spacing, typography } from '@shared/design-system/tokens';
import { useCreateQueueForm } from '@shared/hooks/useCreateQueueForm';
import { BubbleCard } from './BubbleCard';
import { Button } from './Button';
import { FormError } from './FormError';
import { TextField } from './TextField';

/** Formulário de nova fila e confirmação da criação. */
export function CreateQueueForm() {
  const router = useRouter();
  const form = useCreateQueueForm();
  const { created } = form;

  if (created) {
    return (
      <ScrollView contentContainerStyle={styles.success} showsVerticalScrollIndicator={false}>
        <BubbleCard>
          <View accessibilityRole="alert" style={styles.successContent}>
            <CheckCircle size={36} color={colors.success} />
            <Text style={styles.successTitle}>Fila criada com sucesso!</Text>
            <Text style={styles.successText}>{created.name}</Text>
          </View>
          <View style={styles.actions}>
            <Button
              label="Gerenciar fila"
              variant="success"
              onPress={() =>
                router.replace({ pathname: '/fila/gerenciar/[id]', params: { id: created.id } })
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
            <TextField
              label="Nome da fila"
              value={form.values.name}
              onChangeText={(value) => form.setField('name', value)}
              placeholder="Atendimento geral"
              error={form.errors.name}
              icon={<List size={20} color={colors.muted} />}
            />
            <TextField
              label="Tipo de serviço"
              value={form.values.serviceType}
              onChangeText={(value) => form.setField('serviceType', value)}
              placeholder="Consulta médica"
              error={form.errors.serviceType}
              icon={<ClipboardList size={20} color={colors.muted} />}
            />
            <TextField
              label="Tempo médio por pessoa (minutos)"
              value={form.values.averageMinutes}
              onChangeText={(value) => form.setField('averageMinutes', value)}
              placeholder="15"
              keyboardType="number-pad"
              error={form.errors.averageMinutes}
              icon={<Timer size={20} color={colors.muted} />}
            />
            {form.submitError ? <FormError message={form.submitError} /> : null}
          </View>
          <View style={styles.actions}>
            <Button
              label="Criar fila"
              onPress={() => void form.submit()}
              disabled={!form.canSubmit}
              loading={form.isSubmitting}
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
  actions: {
    gap: spacing.sm,
    marginTop: spacing.xl,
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
});
