import { useCallback, useState } from 'react';
import { ApiError } from '@shared/api/client';
import { updateProfile } from '@shared/api/user.service';
import { validateEmail, validateName } from '@shared/validation';
import { useSession } from './useSession';

interface FieldErrors {
  name?: string;
  email?: string;
}

type TouchedFields = Record<keyof FieldErrors, boolean>;

export interface EditProfileFormState {
  name: string;
  email: string;
  nameError?: string;
  emailError?: string;
  submitError: string | null;
  isSubmitting: boolean;
  canSubmit: boolean;
  setName: (value: string) => void;
  setEmail: (value: string) => void;
  reset: () => void;
  submit: () => Promise<boolean>;
}

/** Formulário de nome e e-mail com a mesma validação do cadastro. */
export function useEditProfileForm(): EditProfileFormState {
  const { user, updateUser } = useSession();
  const initialName = user?.name ?? '';
  const initialEmail = user?.email ?? '';
  const [name, setNameValue] = useState(initialName);
  const [email, setEmailValue] = useState(initialEmail);
  const [touched, setTouched] = useState<TouchedFields>({ name: false, email: false });
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const errors: FieldErrors = {
    name: validateName(name),
    email: validateEmail(email),
  };
  const isDirty =
    name.trim() !== initialName || email.trim().toLowerCase() !== initialEmail.toLowerCase();

  const updateField = useCallback(
    (field: keyof FieldErrors, setter: (value: string) => void, value: string) => {
      setter(value);
      setTouched((current) => ({ ...current, [field]: true }));
      setSubmitError(null);
    },
    [],
  );

  const setName = useCallback((value: string) => updateField('name', setNameValue, value), [updateField]);
  const setEmail = useCallback((value: string) => updateField('email', setEmailValue, value), [updateField]);

  const reset = useCallback(() => {
    setNameValue(initialName);
    setEmailValue(initialEmail);
    setTouched({ name: false, email: false });
    setSubmitError(null);
  }, [initialEmail, initialName]);

  const submit = useCallback(async (): Promise<boolean> => {
    setTouched({ name: true, email: true });
    if (errors.name || errors.email) {
      return false;
    }

    setIsSubmitting(true);
    setSubmitError(null);
    try {
      const updated = await updateProfile({
        name: name.trim(),
        email: email.trim().toLowerCase(),
      });
      await updateUser(updated);
      return true;
    } catch (error) {
      const message = error instanceof ApiError ? error.message : null;
      setSubmitError(message ?? 'Não foi possível salvar seus dados. Verifique sua conexão e tente novamente.');
      return false;
    } finally {
      setIsSubmitting(false);
    }
  }, [email, errors.email, errors.name, name, updateUser]);

  return {
    name,
    email,
    nameError: touched.name ? errors.name : undefined,
    emailError: touched.email ? errors.email : undefined,
    submitError,
    isSubmitting,
    canSubmit: !errors.name && !errors.email && isDirty && !isSubmitting,
    setName,
    setEmail,
    reset,
    submit,
  };
}
