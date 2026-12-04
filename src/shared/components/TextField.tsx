import { useState, type ReactNode } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  type KeyboardTypeOptions,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { Eye, EyeOff, AlertCircle } from 'lucide-react-native';
import { border, colors, radius, touchTarget, typography } from '@shared/design-system/tokens';

interface TextFieldProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  error?: string;
  secureTextEntry?: boolean;
  icon?: ReactNode;
  keyboardType?: KeyboardTypeOptions;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  autoComplete?: 'email' | 'name' | 'password' | 'off';
  autoCorrect?: boolean;
  style?: StyleProp<ViewStyle>;
}

export function TextField({
  label,
  value,
  onChangeText,
  placeholder,
  error,
  secureTextEntry = false,
  icon,
  keyboardType,
  autoCapitalize = 'sentences',
  autoComplete = 'off',
  autoCorrect,
  style,
}: TextFieldProps) {
  const [hidden, setHidden] = useState(secureTextEntry);
  const hasError = Boolean(error);

  return (
    <View style={style}>
      <Text style={styles.label}>{label}</Text>
      <View style={[styles.inputRow, hasError ? styles.inputRowError : null]}>
        {icon ? <View style={styles.leftIcon}>{icon}</View> : null}
        <TextInput
          accessibilityLabel={label}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.muted}
          secureTextEntry={hidden}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          autoComplete={autoComplete}
          autoCorrect={autoCorrect}
          style={styles.input}
        />
        {secureTextEntry ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={hidden ? 'Mostrar senha' : 'Ocultar senha'}
            onPress={() => setHidden((prev) => !prev)}
            style={styles.eyeButton}
            hitSlop={8}
          >
            {hidden ? (
              <Eye size={20} color={colors.muted} />
            ) : (
              <EyeOff size={20} color={colors.muted} />
            )}
          </Pressable>
        ) : null}
      </View>
      {hasError ? (
        <View style={styles.errorRow}>
          <AlertCircle size={14} color={colors.danger} />
          <Text style={styles.errorText}>{error}</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    fontFamily: typography.fontFamily.semibold,
    fontSize: typography.size.label,
    lineHeight: typography.lineHeight.label,
    color: colors.ink,
    marginBottom: 8,
  },
  inputRow: {
    minHeight: touchTarget.min,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: border.width,
    borderColor: colors.ink,
    borderRadius: radius.input,
    backgroundColor: colors.card,
    paddingHorizontal: 12,
  },
  inputRowError: {
    borderColor: colors.danger,
  },
  leftIcon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.size.body,
    color: colors.ink,
    paddingVertical: 12,
  },
  eyeButton: {
    minWidth: 44,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  errorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    gap: 6,
  },
  errorText: {
    flex: 1,
    fontFamily: typography.fontFamily.medium,
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.danger,
  },
});
