import { useState } from 'react';
import { create } from '@shared/api/queue.service';
import { messageFor } from './useFocusedData';

const MAX_TEXT_LENGTH = 255;
const MAX_AVERAGE_MINUTES = 1440;

type FieldName = 'name' | 'serviceType' | 'averageMinutes';
type FieldErrors = Partial<Record<FieldName, string>>;

export interface CreatedQueueView {
  id: string;
  name: string;
}

export interface CreateQueueForm {
  values: Record<FieldName, string>;
  errors: FieldErrors;
  setField: (field: FieldName, value: string) => void;
  submit: () => Promise<void>;
  canSubmit: boolean;
  isSubmitting: boolean;
  submitError: string | null;
  created: CreatedQueueView | null;
}

function validateText(value: string, emptyMessage: string): string | undefined {
  const length = value.trim().length;
  if (length === 0) {
    return emptyMessage;
  }
  return length > MAX_TEXT_LENGTH ? `Use no máximo ${MAX_TEXT_LENGTH} caracteres.` : undefined;
}

function validateMinutes(value: string): string | undefined {
  const trimmed = value.trim();
  if (!trimmed) {
    return 'Informe o tempo médio.';
  }
  const minutes = Number(trimmed);
  return /^\d+$/.test(trimmed) && minutes >= 1 && minutes <= MAX_AVERAGE_MINUTES
    ? undefined
    : `Digite um número de 1 a ${MAX_AVERAGE_MINUTES}.`;
}

export function useCreateQueueForm(): CreateQueueForm {
  const [values, setValues] = useState<Record<FieldName, string>>({
    name: '',
    serviceType: '',
    averageMinutes: '',
  });
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [created, setCreated] = useState<CreatedQueueView | null>(null);

  const errors: FieldErrors = {
    name: validateText(values.name, 'Informe o nome da fila.'),
    serviceType: validateText(values.serviceType, 'Informe o tipo de serviço.'),
    averageMinutes: validateMinutes(values.averageMinutes),
  };
  const isValid = !errors.name && !errors.serviceType && !errors.averageMinutes;

  const setField = (field: FieldName, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setTouched((current) => ({ ...current, [field]: true }));
    setSubmitError(null);
  };

  const submit = async () => {
    if (!isValid || isSubmitting) {
      return;
    }
    setIsSubmitting(true);
    setSubmitError(null);
    try {
      const queue = await create({
        name: values.name.trim(),
        serviceType: values.serviceType.trim(),
        averageMinutes: Number(values.averageMinutes.trim()),
      });
      setCreated({ id: queue.id, name: queue.name });
    } catch (reason) {
      setSubmitError(messageFor(reason, 'Não foi possível criar a fila. Tente novamente.'));
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    values,
    errors: {
      name: touched.name ? errors.name : undefined,
      serviceType: touched.serviceType ? errors.serviceType : undefined,
      averageMinutes: touched.averageMinutes ? errors.averageMinutes : undefined,
    },
    setField,
    submit,
    canSubmit: isValid && !isSubmitting,
    isSubmitting,
    submitError,
    created,
  };
}
