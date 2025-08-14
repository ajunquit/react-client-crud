export type Customer = {
  id: string;
  name: string;
  email: string;
  phone: string;
  ruc: string;
  address?: string;
};

export type CustomerDraft = Omit<Customer, "id">;
