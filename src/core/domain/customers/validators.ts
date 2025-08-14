import type { CustomerDraft } from "./Customer";

export type CustomerErrors = Partial<Record<keyof CustomerDraft, string>>;

export function validateCustomerDraft(draft: CustomerDraft): CustomerErrors {
  const errors: CustomerErrors = {};

  if (!draft.name?.trim()) errors.name = "Nombre obligatorio";

  if (!draft.email?.trim()) errors.email = "Email obligatorio";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email))
    errors.email = "Email inválido";

  if (!draft.phone?.trim()) errors.phone = "Teléfono obligatorio";
  else if (!/^\d{7,15}$/.test(draft.phone)) errors.phone = "Usa 7-15 dígitos";

  if (!draft.ruc?.trim()) errors.ruc = "RUC obligatorio";
  else if (!/^\d{13}$/.test(draft.ruc))
    errors.ruc = "RUC debe tener 13 dígitos";

  return errors;
}
