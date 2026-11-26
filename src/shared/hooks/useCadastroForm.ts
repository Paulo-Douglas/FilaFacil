import { useCallback, useState } from 'react';
import { register } from '@shared/api/auth.service';
import { ApiError } from '@shared/api/client';
import type { RegisterInput, UserRole } from '@shared/api/types';
import { clearSignUpDraft, readSignUpDraft, saveSignUpDraft } from '@shared/session/signUpDraft';
import { validateEmail, validateName } from '@shared/validation';
import { useSession } from './useSession';

const MIN_PASSWORD_LENGTH = 8;

interface FieldErrors {
  name?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  role?: string;
}

type TouchedFields = Record<keyof FieldErrors, boolean>;

function validate(
  name: string,
  email: string,
  password: string,
  confirmPassword: string,
  role: UserRole | null,
): FieldErrors {
  return {
    name: validateName(name),
    email: validateEmail(email),
    password: password.length < MIN_PASSWORD_LENGTH ? 'Use pelo menos 8 caracteres.' : undefined,
    confirmPassword:
      confirmPassword.length === 0
        ? 'Confirme sua senha.'
        : password !== confirmPassword
          ? 'As senhas não coincidem.'
          : undefined,
    role: role === null ? 'Escolha como você quer usar o app.' : undefined,
  };
}

type CadastroOutcome = 'signed-in' | 'needs-establishment' | null;

interface CadastroForm {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  role: UserRole | null;
  nameError?: string;
  emailError?: string;
  passwordError?: string;
  confirmPasswordError?: string;
  roleError?: string;
  submitError: string | null;
  isSubmitting: boolean;
  canSubmit: boolean;
  setName: (value: string) => void;
  setEmail: (value: string) => void;
  setPassword: (value: string) => void;
  setConfirmPassword: (value: string) => void;
  setRole: (value: UserRole) => void;
  submit: () => Promise<CadastroOutcome>;
}

export function useCadastroForm(): CadastroForm {
  const { signIn } = useSession();
  const [draft] = useState(() => readSignUpDraft());
  const [name, setNameValue] = useState(draft?.name ?? '');
  const [email, setEmailValue] = useState(draft?.email ?? '');
  const [password, setPasswordValue] = useState(draft?.password ?? '');
  const [confirmPassword, setConfirmPasswordValue] = useState(draft?.password ?? '');
  const [role, setRoleValue] = useState<UserRole | null>(draft?.role ?? null);
  const [touched, setTouched] = useState<TouchedFields>({
    name: false,
    email: false,
    password: false,
    confirmPassword: false,
    role: false,
  });
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const errors = validate(name, email, password, confirmPassword, role);

  const updateField = useCallback(
    <K extends keyof FieldErrors>(field: K, setter: (value: string) => void, value: string) => {
      setter(value);
      setTouched((current) => ({ ...current, [field]: true }));
      setSubmitError(null);
    },
    [],
  );

  const setName = useCallback((value: string) => updateField('name', setNameValue, value), [updateField]);
  const setEmail = useCallback((value: string) => updateField('email', setEmailValue, value), [updateField]);
  const setPassword = useCallback(
    (value: string) => updateField('password', setPasswordValue, value),
    [updateField],
  );
  const setConfirmPassword = useCallback(
    (value: string) => updateField('confirmPassword', setConfirmPasswordValue, value),
    [updateField],
  );

  const setRole = useCallback((value: UserRole) => {
    setRoleValue(value);
    setTouched((current) => ({ ...current, role: true }));
    setSubmitError(null);
  }, []);

  const submit = useCallback(async (): Promise<CadastroOutcome> => {
    setTouched({ name: true, email: true, password: true, confirmPassword: true, role: true });
    if (errors.name || errors.email || errors.password || errors.confirmPassword || errors.role || !role) {
      return null;
    }

    const input: RegisterInput = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
      role,
    };

    setIsSubmitting(true);
    setSubmitError(null);
    try {
      if (role === 'cliente') {
        const session = await register(input);
        await signIn(session);
        clearSignUpDraft();
        return 'signed-in';
      }

      // A etapa do estabelecimento faz o cadastro do responsável (iteração 6).
      saveSignUpDraft(input);
      return 'needs-establishment';
    } catch (error) {
      const message = error instanceof ApiError ? error.message : null;
      setSubmitError(message ?? 'Não foi possível criar a conta. Verifique sua conexão e tente novamente.');
      return null;
    } finally {
      setIsSubmitting(false);
    }
  }, [email, errors, name, password, role, signIn]);

  return {
    name,
    email,
    password,
    confirmPassword,
    role,
    nameError: touched.name ? errors.name : undefined,
    emailError: touched.email ? errors.email : undefined,
    passwordError: touched.password ? errors.password : undefined,
    confirmPasswordError: touched.confirmPassword ? errors.confirmPassword : undefined,
    roleError: touched.role ? errors.role : undefined,
    submitError,
    isSubmitting,
    canSubmit: !errors.name && !errors.email && !errors.password && !errors.confirmPassword && !errors.role && !isSubmitting,
    setName,
    setEmail,
    setPassword,
    setConfirmPassword,
    setRole,
    submit,
  };
}
