import { useCallback, useState } from 'react';
import { login } from '@shared/api/auth.service';
import { ApiError } from '@shared/api/client';
import { useSession } from './useSession';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface FieldErrors {
  email?: string;
  password?: string;
}

function validate(email: string, password: string): FieldErrors {
  const trimmedEmail = email.trim();
  return {
    email: !trimmedEmail
      ? 'Informe seu e-mail.'
      : !EMAIL_PATTERN.test(trimmedEmail)
        ? 'Digite um e-mail válido.'
        : undefined,
    password: password.length === 0 ? 'Informe sua senha.' : undefined,
  };
}

interface LoginForm {
  email: string;
  password: string;
  emailError?: string;
  passwordError?: string;
  submitError: string | null;
  isSubmitting: boolean;
  canSubmit: boolean;
  setEmail: (value: string) => void;
  setPassword: (value: string) => void;
  submit: () => Promise<boolean>;
}

export function useLoginForm(): LoginForm {
  const { signIn } = useSession();
  const [email, setEmailValue] = useState('');
  const [password, setPasswordValue] = useState('');
  const [touched, setTouched] = useState({ email: false, password: false });
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const errors = validate(email, password);

  const setEmail = useCallback((value: string) => {
    setEmailValue(value);
    setTouched((current) => ({ ...current, email: true }));
    setSubmitError(null);
  }, []);

  const setPassword = useCallback((value: string) => {
    setPasswordValue(value);
    setTouched((current) => ({ ...current, password: true }));
    setSubmitError(null);
  }, []);

  const submit = useCallback(async () => {
    setTouched({ email: true, password: true });
    if (errors.email || errors.password) {
      return false;
    }

    setIsSubmitting(true);
    setSubmitError(null);
    try {
      const session = await login({ email: email.trim(), password });
      await signIn(session);
      return true;
    } catch (error) {
      const message = error instanceof ApiError ? error.message : null;
      setSubmitError(message ?? 'Não foi possível entrar. Verifique sua conexão e tente novamente.');
      return false;
    } finally {
      setIsSubmitting(false);
    }
  }, [email, errors.email, errors.password, password, signIn]);

  return {
    email,
    password,
    emailError: touched.email ? errors.email : undefined,
    passwordError: touched.password ? errors.password : undefined,
    submitError,
    isSubmitting,
    canSubmit: !errors.email && !errors.password && !isSubmitting,
    setEmail,
    setPassword,
    submit,
  };
}
