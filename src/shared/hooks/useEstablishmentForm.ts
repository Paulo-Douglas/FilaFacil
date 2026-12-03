import { useCallback, useState } from 'react';
import { login, register } from '@shared/api/auth.service';
import { ApiError, setAuthToken } from '@shared/api/client';
import { create as createEstablishment } from '@shared/api/establishment.service';
import type { RegisterInput, Session } from '@shared/api/types';
import { clearSignUpDraft, readSignUpDraft } from '@shared/session/signUpDraft';
import { useSession } from './useSession';

interface FieldErrors {
  name?: string;
  serviceType?: string;
  address?: string;
}

type TouchedFields = Record<keyof FieldErrors, boolean>;

function validate(name: string, serviceType: string, address: string): FieldErrors {
  return {
    name: name.trim().length === 0 ? 'Informe o nome do estabelecimento.' : undefined,
    serviceType: serviceType.trim().length === 0 ? 'Informe o tipo de serviço.' : undefined,
    address: address.trim().length === 0 ? 'Informe o endereço resumido.' : undefined,
  };
}

/** Se o cadastro foi criado mas a etapa do estabelecimento falhou, reaproveita a conta no retry. */
async function registerOrReuse(draft: RegisterInput): Promise<Session> {
  try {
    return await register(draft);
  } catch (error) {
    if (!(error instanceof ApiError) || error.status !== 409) {
      throw error;
    }
    try {
      return await login({ email: draft.email, password: draft.password });
    } catch {
      throw error;
    }
  }
}

interface EstablishmentForm {
  hasDraft: boolean;
  name: string;
  serviceType: string;
  address: string;
  nameError?: string;
  serviceTypeError?: string;
  addressError?: string;
  submitError: string | null;
  isSubmitting: boolean;
  canSubmit: boolean;
  setName: (value: string) => void;
  setServiceType: (value: string) => void;
  setAddress: (value: string) => void;
  submit: () => Promise<boolean>;
}

export function useEstablishmentForm(): EstablishmentForm {
  const { signIn } = useSession();
  const [draft] = useState(() => readSignUpDraft());
  const [name, setNameValue] = useState('');
  const [serviceType, setServiceTypeValue] = useState('');
  const [address, setAddressValue] = useState('');
  const [touched, setTouched] = useState<TouchedFields>({
    name: false,
    serviceType: false,
    address: false,
  });
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const errors = validate(name, serviceType, address);

  const updateField = useCallback(
    <K extends keyof FieldErrors>(field: K, setter: (value: string) => void, value: string) => {
      setter(value);
      setTouched((current) => ({ ...current, [field]: true }));
      setSubmitError(null);
    },
    [],
  );

  const setName = useCallback((value: string) => updateField('name', setNameValue, value), [updateField]);
  const setServiceType = useCallback(
    (value: string) => updateField('serviceType', setServiceTypeValue, value),
    [updateField],
  );
  const setAddress = useCallback(
    (value: string) => updateField('address', setAddressValue, value),
    [updateField],
  );

  const submit = useCallback(async () => {
    setTouched({ name: true, serviceType: true, address: true });
    if (!draft || errors.name || errors.serviceType || errors.address) {
      return false;
    }

    setIsSubmitting(true);
    setSubmitError(null);
    try {
      const session = await registerOrReuse(draft);
      // Sem o token, o backend responde 401 ao criar o estabelecimento.
      setAuthToken(session.token);
      // Cada responsável tem no máximo um estabelecimento: o service substitui qualquer registro anterior.
      const establishment = await createEstablishment({
        ownerId: session.user.id,
        name: name.trim(),
        serviceType: serviceType.trim(),
        address: address.trim(),
      });
      await signIn({ ...session, establishment });
      clearSignUpDraft();
      return true;
    } catch (error) {
      const message = error instanceof ApiError ? error.message : null;
      setSubmitError(message ?? 'Não foi possível criar a conta. Verifique sua conexão e tente novamente.');
      return false;
    } finally {
      setIsSubmitting(false);
    }
  }, [address, draft, errors, name, serviceType, signIn]);

  return {
    hasDraft: Boolean(draft),
    name,
    serviceType,
    address,
    nameError: touched.name ? errors.name : undefined,
    serviceTypeError: touched.serviceType ? errors.serviceType : undefined,
    addressError: touched.address ? errors.address : undefined,
    submitError,
    isSubmitting,
    canSubmit:
      Boolean(draft) &&
      !errors.name &&
      !errors.serviceType &&
      !errors.address &&
      !isSubmitting,
    setName,
    setServiceType,
    setAddress,
    submit,
  };
}