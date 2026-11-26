import { Mail, UserRound } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing, typography } from '@shared/design-system/tokens';
import type { EditProfileFormState } from '@shared/hooks/useEditProfileForm';
import { BubbleCard } from './BubbleCard';
import { Button } from './Button';
import { FormError } from './FormError';
import { TextField } from './TextField';

interface EditProfileFormProps {
  form: EditProfileFormState;
  onCancel: () => void;
  onSaved: () => void;
}

export function EditProfileForm({ form, onCancel, onSaved }: EditProfileFormProps) {
  const handleSubmit = async () => {
    if (await form.submit()) {
      onSaved();
    }
  };

  return (
    <BubbleCard>
      <Text style={styles.title}>Editar perfil</Text>
      <Text style={styles.subtitle}>Atualize seus dados para continuar usando o app.</Text>

      <View style={styles.fields}>
        <TextField
          label="Nome completo"
          value={form.name}
          onChangeText={form.setName}
          placeholder="Paulo Douglas"
          error={form.nameError}
          icon={<UserRound size={20} color={colors.muted} />}
          autoComplete="name"
        />
        <TextField
          label="E-mail"
          value={form.email}
          onChangeText={form.setEmail}
          placeholder="paulo@email.com"
          error={form.emailError}
          icon={<Mail size={20} color={colors.muted} />}
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
        />
      </View>

      {form.submitError ? <View style={styles.error}><FormError message={form.submitError} /></View> : null}

      <View style={styles.actions}>
        <Button
          label="Salvar alterações"
          onPress={handleSubmit}
          disabled={!form.canSubmit}
          loading={form.isSubmitting}
        />
        <Button label="Cancelar" variant="secondary" onPress={onCancel} />
      </View>
    </BubbleCard>
  );
}

const styles = StyleSheet.create({
  title: {
    fontFamily: typography.fontFamily.extrabold,
    fontSize: typography.size.titleCard,
    lineHeight: typography.lineHeight.titleCard,
    color: colors.ink,
  },
  subtitle: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.muted,
    marginTop: spacing.xxs,
  },
  fields: {
    gap: spacing.md,
    marginTop: spacing.lg,
  },
  error: {
    marginTop: spacing.md,
  },
  actions: {
    gap: spacing.sm,
    marginTop: spacing.lg,
  },
});
