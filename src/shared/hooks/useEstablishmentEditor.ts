import { useCallback, useEffect, useState } from 'react';
import { ApiError } from '@shared/api/client';
import { getByOwner, update } from '@shared/api/establishment.service';
import type { Establishment } from '@shared/api/types';
import { useSession } from './useSession';

export type EstablishmentEditorStatus = 'loading' | 'ready' | 'error';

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

export interface EstablishmentEditorState {
  status: EstablishmentEditorStatus;
  isEditing: boolean;
  name: string;
  serviceType: string;
  address: string;
  nameError?: string;
  serviceTypeError?: string;
  addressError?: string;
  loadError: string | null;
  submitError: string | null;
  isSubmitting: boolean;
  canSave: boolean;
  startEditing: () => void;
  cancelEditing: () => void;
  setName: (value: string) => void;
  setServiceType: (value: string) => void;
  setAddress: (value: string) => void;
  retry: () => void;
  submit: () => Promise<boolean>;
}

/** Carrega o estabelecimento do responsável e salva as alterações na sessão e no service. */
export function useEstablishmentEditor(): EstablishmentEditorState {
  const { user, updateEstablishment } = useSession();
  const [status, setStatus] = useState<EstablishmentEditorStatus>('loading');
  const [initial, setInitial] = useState<Establishment | null>(null);
  const [name, setNameValue] = useState('');
  const [serviceType, setServiceTypeValue] = useState('');
  const [address, setAddressValue] = useState('');
  const [touched, setTouched] = useState<TouchedFields>({
    name: false,
    serviceType: false,
    address: false,
  });
  const [loadError, setLoadError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let isActive = true;

    if (!user) {
      setStatus('error');
      setLoadError('Não foi possível identificar seu perfil. Entre novamente.');
      return;
    }

    setStatus('loading');
    setLoadError(null);
    getByOwner(user.id)
      .then((found) => {
        if (!isActive) {
          return;
        }
        if (!found) {
          setStatus('error');
          setLoadError('Não encontramos seu estabelecimento. Refaça o cadastro para continuar.');
          return;
        }
        setInitial(found);
        setNameValue(found.name);
        setServiceTypeValue(found.serviceType);
        setAddressValue(found.address);
        setIsEditing(false);
        setStatus('ready');
      })
      .catch((reason: unknown) => {
        if (!isActive) {
          return;
        }
        const message = reason instanceof ApiError ? reason.message : null;
        setLoadError(message ?? 'Não foi possível carregar o estabelecimento. Tente novamente.');
        setStatus('error');
      });

    return () => {
      isActive = false;
    };
  }, [user, attempt]);

  const errors = validate(name, serviceType, address);
  const hasChanges = Boolean(
    initial &&
      (name.trim() !== initial.name ||
        serviceType.trim() !== initial.serviceType ||
        address.trim() !== initial.address),
  );

  const updateField = useCallback(
    (field: keyof FieldErrors, setter: (value: string) => void, value: string) => {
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
  const setAddress = useCallback((value: string) => updateField('address', setAddressValue, value), [updateField]);

  const startEditing = useCallback(() => {
    setIsEditing(true);
    setSubmitError(null);
  }, []);

  const cancelEditing = useCallback(() => {
    if (initial) {
      setNameValue(initial.name);
      setServiceTypeValue(initial.serviceType);
      setAddressValue(initial.address);
    }
    setTouched({ name: false, serviceType: false, address: false });
    setSubmitError(null);
    setIsEditing(false);
  }, [initial]);

  const retry = useCallback(() => setAttempt((value) => value + 1), []);

  const submit = useCallback(async (): Promise<boolean> => {
    setTouched({ name: true, serviceType: true, address: true });
    if (!initial || errors.name || errors.serviceType || errors.address) {
      return false;
    }

    setIsSubmitting(true);
    setSubmitError(null);
    try {
      const updated = await update(initial.id, {
        name: name.trim(),
        serviceType: serviceType.trim(),
        address: address.trim(),
      });
      await updateEstablishment(updated);
      setInitial(updated);
      setNameValue(updated.name);
      setServiceTypeValue(updated.serviceType);
      setAddressValue(updated.address);
      setIsEditing(false);
      return true;
    } catch (error) {
      const message = error instanceof ApiError ? error.message : null;
      setSubmitError(message ?? 'Não foi possível salvar. Verifique sua conexão e tente novamente.');
      return false;
    } finally {
      setIsSubmitting(false);
    }
  }, [address, errors, initial, name, serviceType, updateEstablishment]);

  return {
    status,
    isEditing,
    name,
    serviceType,
    address,
    nameError: touched.name ? errors.name : undefined,
    serviceTypeError: touched.serviceType ? errors.serviceType : undefined,
    addressError: touched.address ? errors.address : undefined,
    loadError,
    submitError,
    isSubmitting,
    canSave: isEditing && hasChanges && !errors.name && !errors.serviceType && !errors.address && !isSubmitting,
    startEditing,
    cancelEditing,
    setName,
    setServiceType,
    setAddress,
    retry,
    submit,
  };
}
