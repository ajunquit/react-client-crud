import type { Customer, CustomerDraft } from "../customers/Customer";

export interface CustomerRepository {
  list(): Promise<Customer[]>;
  create(input: CustomerDraft): Promise<Customer>;
  update(id: string, patch: CustomerDraft): Promise<Customer>;
  remove(id: string): Promise<void>;
}
