import { LS_KEY } from "../../config/constants";
import type {
  Customer,
  CustomerDraft,
} from "../../core/domain/customers/Customer";
import type { CustomerRepository } from "../../core/domain/ports/CustomerRepository";
import { newId } from "../../core/utils/id";

const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

export class LocalStorageCustomerRepository implements CustomerRepository {
  async list(): Promise<Customer[]> {
    await delay(120);
    const raw = localStorage.getItem(LS_KEY);
    return raw ? (JSON.parse(raw) as Customer[]) : [];
  }

  async create(input: CustomerDraft): Promise<Customer> {
    await delay(150);
    const data = await this.list();
    const created: Customer = { id: newId(), ...input };
    localStorage.setItem(LS_KEY, JSON.stringify([created, ...data]));
    return created;
  }

  async update(id: string, patch: CustomerDraft): Promise<Customer> {
    await delay(150);
    const data = await this.list();
    const idx = data.findIndex((c) => c.id === id);
    if (idx < 0) throw new Error("Cliente no encontrado");
    const updated: Customer = { ...data[idx], ...patch };
    data[idx] = updated;
    localStorage.setItem(LS_KEY, JSON.stringify(data));
    return updated;
  }

  async remove(id: string): Promise<void> {
    await delay(120);
    const data = await this.list();
    localStorage.setItem(
      LS_KEY,
      JSON.stringify(data.filter((c) => c.id !== id))
    );
  }
}
