import { CheckCircle, ClipboardList, MapPin, Pencil, Store } from 'lucide-react-native';
import { useState, type ReactNode } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { colors, spacing, touchTarget, typography } from '@shared/design-system/tokens';
import { useEstablishmentEditor } from '@shared/hooks/useEstablishmentEditor';
import { BubbleCard } from './BubbleCard';
import { Button } from './Button';
import { DashboardError } from './DashboardError';
import { DashboardLoading } from './DashboardLoading';
import { FormError } from './FormError';
import { TextField } from './TextField';

interface EstablishmentValueProps {
  icon: ReactNode;
  label: string;
  value: string;
}

function EstablishmentValue({ icon, label, value }: EstablishmentValueProps) {
  return (
    <View style={styles.valueRow}>
      <View style={styles.valueIcon}>{icon}</View>
      <View style={styles.valueBlock}>
        <Text style={styles.valueLabel}>{label}</Text>
        <Text style={styles.value}>{value}</Text>
      </View>
    </View>
  );
}

/** Exibe e edita os dados do estabelecimento do responsável. */
export function EstablishmentEditor() {
  const editor = useEstablishmentEditor();
  const [saved, setSaved] = useState(false);

  const handleEdit = () => {
    setSaved(false);
    editor.startEditing();
  };

  const handleCancel = () => {
    editor.cancelEditing();
    setSaved(false);
  };

  const handleSubmit = async () => {
    if (await editor.submit()) {
      setSaved(true);
    }
  };

  if (editor.status === 'loading') {
    return <DashboardLoading />;
  }

  if (editor.status === 'error') {
    return (
      <DashboardError
        message={editor.loadError ?? 'Não foi possível carregar o estabelecimento.'}
        onRetry={editor.retry}
      />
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
          <View style={styles.header}>
            <Text style={styles.title}>Dados do estabelecimento</Text>
            {!editor.isEditing ? (
              <View style={styles.editAction}>
                <Button
                  label="Editar"
                  variant="secondary"
                  icon={<Pencil size={18} color={colors.ink} />}
                  onPress={handleEdit}
                />
              </View>
            ) : null}
          </View>

          {editor.isEditing ? (
            <View style={styles.fields}>
              <TextField
                label="Nome do estabelecimento"
                value={editor.name}
                onChangeText={editor.setName}
                placeholder="Clínica Vida"
                error={editor.nameError}
                icon={<Store size={20} color={colors.muted} />}
              />
              <TextField
                label="Tipo de serviço"
                value={editor.serviceType}
                onChangeText={editor.setServiceType}
                placeholder="Clínica médica"
                error={editor.serviceTypeError}
                icon={<ClipboardList size={20} color={colors.muted} />}
              />
              <TextField
                label="Endereço resumido"
                value={editor.address}
                onChangeText={editor.setAddress}
                placeholder="Rua das Flores, 42 — Centro"
                error={editor.addressError}
                icon={<MapPin size={20} color={colors.muted} />}
              />
            </View>
          ) : (
            <View style={styles.values}>
              <EstablishmentValue
                icon={<Store size={20} color={colors.primary} />}
                label="Nome do estabelecimento"
                value={editor.name}
              />
              <EstablishmentValue
                icon={<ClipboardList size={20} color={colors.primary} />}
                label="Tipo de serviço"
                value={editor.serviceType}
              />
              <EstablishmentValue
                icon={<MapPin size={20} color={colors.primary} />}
                label="Endereço resumido"
                value={editor.address}
              />
            </View>
          )}

          {editor.submitError ? (
            <View style={styles.feedback}>
              <FormError message={editor.submitError} />
            </View>
          ) : null}

          {saved ? (
            <View accessibilityRole="text" style={styles.saved}>
              <CheckCircle size={20} color={colors.success} />
              <Text style={styles.savedText}>Alterações salvas com sucesso!</Text>
            </View>
          ) : null}

          {editor.isEditing ? (
            <View style={styles.actions}>
              <Button
                label="Salvar alterações"
                onPress={handleSubmit}
                disabled={!editor.canSave}
                loading={editor.isSubmitting}
              />
              <Button label="Cancelar" variant="secondary" onPress={handleCancel} />
            </View>
          ) : null}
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
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  title: {
    flex: 1,
    fontFamily: typography.fontFamily.extrabold,
    fontSize: typography.size.titleCard,
    lineHeight: typography.lineHeight.titleCard,
    color: colors.ink,
  },
  editAction: {
    minHeight: touchTarget.button,
  },
  fields: {
    gap: spacing.md,
    marginTop: spacing.lg,
  },
  values: {
    gap: spacing.md,
    marginTop: spacing.lg,
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  valueIcon: {
    width: 28,
    alignItems: 'center',
    paddingTop: spacing.xxs,
  },
  valueBlock: {
    flex: 1,
  },
  valueLabel: {
    fontFamily: typography.fontFamily.semibold,
    fontSize: typography.size.label,
    lineHeight: typography.lineHeight.label,
    color: colors.muted,
  },
  value: {
    fontFamily: typography.fontFamily.medium,
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.ink,
    marginTop: spacing.xxs,
  },
  feedback: {
    marginTop: spacing.md,
  },
  saved: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginTop: spacing.md,
  },
  savedText: {
    flex: 1,
    fontFamily: typography.fontFamily.semibold,
    fontSize: typography.size.body,
    color: colors.success,
  },
  actions: {
    gap: spacing.sm,
    marginTop: spacing.lg,
  },
});
