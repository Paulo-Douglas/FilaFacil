import { useRouter } from 'expo-router';
import { Bell, CircleHelp, LogOut, Mail, Pencil, Store, UserRound } from 'lucide-react-native';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors, spacing, typography } from '@shared/design-system/tokens';
import { useEditProfileForm } from '@shared/hooks/useEditProfileForm';
import { useSession } from '@shared/hooks/useSession';
import { Avatar } from './Avatar';
import { Badge, type BadgeVariant } from './Badge';
import { BubbleCard } from './BubbleCard';
import { ConfirmModal } from './ConfirmModal';
import { EditProfileForm } from './EditProfileForm';
import { ProfileRow } from './ProfileRow';
import { ScreenHeader } from './ScreenHeader';

/** Perfil do cliente e do responsável, com edição de dados e saída confirmada. */
export function ProfileHome() {
  const router = useRouter();
  const { user, role, signOut } = useSession();
  const form = useEditProfileForm();
  const [isEditing, setIsEditing] = useState(false);
  const [isConfirmingSignOut, setIsConfirmingSignOut] = useState(false);

  const roleBadge: { label: string; variant: BadgeVariant } =
    role === 'responsavel'
      ? { label: 'Responsável', variant: 'warning' }
      : { label: 'Cliente', variant: 'primary' };

  const openPlaceholder = (title: string) => {
    router.push({ pathname: '/placeholders/em-breve', params: { title } });
  };

  const handleStartEdit = () => {
    form.reset();
    setIsEditing(true);
  };

  const handleSignOut = async () => {
    setIsConfirmingSignOut(false);
    await signOut();
    router.replace('/(auth)/onboarding');
  };

  return (
    <View style={styles.flex}>
      <ScreenHeader title="Perfil" subtitle="Seus dados e preferências">
        <View style={styles.identity}>
          <Avatar name={user?.name ?? ''} size={56} />
          <View style={styles.identityText}>
            <Text style={styles.name}>{user?.name ?? 'Usuário'}</Text>
            <View style={styles.emailRow}>
              <Mail size={16} color={colors.inkOnDark} />
              <Text style={styles.email}>{user?.email ?? ''}</Text>
            </View>
          </View>
          <Badge label={roleBadge.label} variant={roleBadge.variant} />
        </View>
      </ScreenHeader>

      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        {isEditing ? (
          <EditProfileForm
            form={form}
            onCancel={() => setIsEditing(false)}
            onSaved={() => setIsEditing(false)}
          />
        ) : (
          <BubbleCard>
            {role === 'responsavel' ? (
              <ProfileRow
                icon={<Store size={20} color={colors.primary} />}
                label="Meu estabelecimento"
                onPress={() => router.push('/perfil/meu-estabelecimento')}
                showDivider
              />
            ) : null}
            <ProfileRow
              icon={<Pencil size={20} color={colors.primary} />}
              label="Editar perfil"
              onPress={handleStartEdit}
              showDivider
            />
            <ProfileRow
              icon={<Bell size={20} color={colors.primary} />}
              label="Notificações"
              onPress={() => router.push('/perfil/notificacoes')}
              showDivider
            />
            <ProfileRow
              icon={<CircleHelp size={20} color={colors.primary} />}
              label="Ajuda"
              onPress={() => openPlaceholder('Ajuda')}
              showDivider
            />
            <ProfileRow
              icon={<LogOut size={20} color={colors.danger} />}
              label="Sair da conta"
              onPress={() => setIsConfirmingSignOut(true)}
              danger
              showChevron={false}
            />
          </BubbleCard>
        )}
      </ScrollView>

      <ConfirmModal
        visible={isConfirmingSignOut}
        title="Sair da conta?"
        description="Você precisará entrar novamente para acompanhar suas filas."
        confirmLabel="Sair da conta"
        dangerous
        onConfirm={handleSignOut}
        onCancel={() => setIsConfirmingSignOut(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  identity: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  identityText: {
    flex: 1,
  },
  name: {
    fontFamily: typography.fontFamily.extrabold,
    fontSize: typography.size.titleCard,
    lineHeight: typography.lineHeight.titleCard,
    color: colors.white,
  },
  emailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xxs,
    marginTop: spacing.xxs,
  },
  email: {
    flex: 1,
    fontFamily: typography.fontFamily.medium,
    fontSize: typography.size.label,
    lineHeight: typography.lineHeight.label,
    color: colors.inkOnDark,
  },
  scroll: {
    flexGrow: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    paddingBottom: spacing.xxxl,
  },
});
