import { useRouter } from 'expo-router';
import { AlertCircle, ArrowLeft, ClipboardList, MapPin, Store } from 'lucide-react-native';
import {
  KeyboardAvoidingView,
  Platform,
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
import { TextField } from '@shared/components/TextField';
import { useEstablishmentForm } from '@shared/hooks/useEstablishmentForm';
import { border, colors, radius, spacing, typography } from '@shared/design-system/tokens';

export default function EstabelecimentoScreen() {
  const router = useRouter();
  const form = useEstablishmentForm();

  const handleSubmit = async () => {
    const created = await form.submit();
    if (created) {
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
            <Badge label="ETAPA 2 DE 2" variant="primary" />
            <Text style={styles.title}>Seu estabelecimento</Text>
            <Text style={styles.subtitle}>
              Informe os dados que aparecerão para quem entrar na fila.
            </Text>

            {form.hasDraft ? (
              <>
                <View style={styles.fields}>
                  <TextField
                    label="Nome do estabelecimento"
                    value={form.name}
                    onChangeText={form.setName}
                    placeholder="Clínica Vida"
                    error={form.nameError}
                    icon={<Store size={20} color={colors.muted} />}
                  />
                  <TextField
                    label="Tipo de serviço"
                    value={form.serviceType}
                    onChangeText={form.setServiceType}
                    placeholder="Clínica médica"
                    error={form.serviceTypeError}
                    icon={<ClipboardList size={20} color={colors.muted} />}
                  />
                  <TextField
                    label="Endereço resumido"
                    value={form.address}
                    onChangeText={form.setAddress}
                    placeholder="Rua das Flores, 42 — Centro"
                    error={form.addressError}
                    icon={<MapPin size={20} color={colors.muted} />}
                  />
                </View>

                <View accessibilityRole="text" style={styles.notice}>
                  <AlertCircle size={20} color={colors.warningText} />
                  <Text style={styles.noticeText}>
                    Você poderá editar essas informações a qualquer momento no seu perfil.
                  </Text>
                </View>

                {form.submitError ? <FormError message={form.submitError} /> : null}

                <View style={styles.primaryAction}>
                  <Button
                    label="Criar conta"
                    onPress={handleSubmit}
                    disabled={!form.canSubmit}
                    loading={form.isSubmitting}
                  />
                </View>

                <View style={styles.backAction}>
                  <Button
                    label="Voltar"
                    variant="secondary"
                    icon={<ArrowLeft size={20} color={colors.ink} />}
                    onPress={() => router.back()}
                  />
                </View>
              </>
            ) : (
              <>
                <FormError message="Não encontramos os dados do cadastro. Preencha novamente para continuar." />
                <View style={styles.primaryAction}>
                  <Button
                    label="Voltar ao cadastro"
                    onPress={() => router.replace('/(auth)/cadastro')}
                  />
                </View>
              </>
            )}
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
  notice: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.xs,
    marginTop: spacing.lg,
    padding: spacing.sm,
    borderWidth: border.thin,
    borderColor: colors.warning,
    borderRadius: radius.input,
    backgroundColor: colors.warningSoft,
  },
  noticeText: {
    flex: 1,
    fontFamily: typography.fontFamily.medium,
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.warningText,
  },
  primaryAction: {
    marginTop: spacing.lg,
  },
  backAction: {
    marginTop: spacing.sm,
  },
});
