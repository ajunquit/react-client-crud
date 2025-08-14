import { createContext, useContext, useMemo } from "react";
import type { CustomerRepository } from "../../core/domain/ports/CustomerRepository";
import { LocalStorageCustomerRepository } from "../../infrastructure/repositories/LocalStorageCustomerRepository";

const CustomerRepoCtx = createContext<CustomerRepository | null>(null);

export function CustomerRepoProvider({ children }: { children: React.ReactNode }) {
  const repo = useMemo(() => {
    // Cambia aquí si quieres HTTP:
    // return new HttpCustomerRepository();
    return new LocalStorageCustomerRepository();
  }, []);
  return <CustomerRepoCtx.Provider value={repo}>{children}</CustomerRepoCtx.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCustomerRepo() {
  const ctx = useContext(CustomerRepoCtx);
  if (!ctx) throw new Error("CustomerRepoProvider no encontrado");
  return ctx;
}