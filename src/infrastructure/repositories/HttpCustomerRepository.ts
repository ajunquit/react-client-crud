import type {
  Customer,
  CustomerDraft,
} from "../../core/domain/customers/Customer";
import type { CustomerRepository } from "../../core/domain/ports/CustomerRepository";
import { http } from "../http/client";

export class HttpCustomerRepository implements CustomerRepository {
  list(): Promise<Customer[]> {
    return http<Customer[]>("/api/customers");
  }
  create(input: CustomerDraft): Promise<Customer> {
    return http<Customer>("/api/customers", {
      method: "POST",
      body: JSON.stringify(input),
    });
  }
  update(id: string, patch: CustomerDraft): Promise<Customer> {
    return http<Customer>(`/api/customers/${id}`, {
      method: "PUT",
      body: JSON.stringify(patch),
    });
  }
  remove(id: string): Promise<void> {
    return http<void>(`/api/customers/${id}`, { method: "DELETE" });
  }
}
