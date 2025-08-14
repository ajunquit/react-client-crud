import React, { useEffect, useMemo, useState } from "react";

import type { Customer, CustomerDraft } from "../../../core/domain/customers/Customer";
import { useCustomerRepo } from "../../../app/providers/CustomerRepoProvider";
import { validateCustomerDraft, type CustomerErrors } from "../../../core/domain/customers/validators";
import { CustomerTable } from "../components/CustomerTable";
import { Field } from "../../../shared/ui/Field";


export function CustomersPage() {
  const repo = useCustomerRepo();

  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  // Form state
  const empty: CustomerDraft = { name: "", email: "", phone: "", ruc: "", address: "" };
  const [draft, setDraft] = useState<CustomerDraft>(empty);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [errors, setErrors] = useState<CustomerErrors>({});
  const isEditing = Boolean(editingId);

  useEffect(() => {
    (async () => {
      const data = await repo.list();
      // seed de demo solo si está vacío (opcional)
      if (data.length === 0 && import.meta.env.DEV) {
        await repo.create({ name: "Andrea Sánchez", email: "andrea1@mail.com", phone: "0991234567", ruc: "1790012345001", address: "Quito" });
        await repo.create({ name: "Carlos Pérez",  email: "carlos@mail.com",  phone: "022345678",  ruc: "1790022222001", address: "Guayaquil" });
      }
      setCustomers(await repo.list());
      setLoading(false);
    })();
  }, [repo]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return customers;
    return customers.filter((c) =>
      [c.name, c.email, c.phone, c.ruc, c.address ?? ""].some(v => v.toLowerCase().includes(q))
    );
  }, [customers, search]);

  function handleChange<K extends keyof CustomerDraft>(key: K, value: CustomerDraft[K]) {
    setDraft(d => ({ ...d, [key]: value }));
    if (errors[key]) setErrors(e => ({ ...e, [key]: undefined }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const nextErrors = validateCustomerDraft(draft);
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;

    if (isEditing && editingId) {
      const updated = await repo.update(editingId, draft);
      setCustomers(arr => arr.map(c => c.id === editingId ? updated : c));
    } else {
      const created = await repo.create(draft);
      setCustomers(arr => [created, ...arr]);
    }
    resetForm();
  }

  function resetForm() {
    setDraft(empty);
    setEditingId(null);
    setErrors({});
  }

  function startEdit(c: Customer) {
    setEditingId(c.id);
    setDraft({ name: c.name, email: c.email, phone: c.phone, ruc: c.ruc, address: c.address ?? "" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function remove(id: string) {
    if (!confirm("¿Eliminar este cliente?")) return;
    await repo.remove(id);
    setCustomers(arr => arr.filter(c => c.id !== id));
    if (editingId === id) resetForm();
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-6xl p-6">
        <header className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-semibold tracking-tight">Clientes · React 18 CRUD</h1>
          <div className="flex gap-2">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar por nombre, email, ruc…"
              className="w-64 rounded-xl border px-3 py-2 text-sm shadow-sm outline-none focus:ring"
            />
            {search && (
              <button className="rounded-xl border px-3 py-2 text-sm" onClick={() => setSearch("")}>Limpiar</button>
            )}
          </div>
        </header>

        <div className="mb-8 rounded-2xl bg-white p-5 shadow">
          <h2 className="mb-4 text-lg font-medium">{isEditing ? "Editar cliente" : "Nuevo cliente"}</h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Field label="Nombre" error={errors.name}>
              <input className="w-full rounded-xl border px-3 py-2 outline-none focus:ring"
                     value={draft.name}
                     onChange={(e) => handleChange("name", e.target.value)}
                     placeholder="Ej: Andrea Sánchez"/>
            </Field>
            <Field label="Email" error={errors.email}>
              <input type="email" className="w-full rounded-xl border px-3 py-2 outline-none focus:ring"
                     value={draft.email}
                     onChange={(e) => handleChange("email", e.target.value)}
                     placeholder="correo@dominio.com"/>
            </Field>
            <Field label="Teléfono" error={errors.phone}>
              <input inputMode="numeric" className="w-full rounded-xl border px-3 py-2 outline-none focus:ring"
                     value={draft.phone}
                     onChange={(e) => handleChange("phone", e.target.value.replace(/[^0-9]/g, ""))}
                     placeholder="Solo dígitos"/>
            </Field>
            <Field label="RUC" error={errors.ruc}>
              <input inputMode="numeric" maxLength={13} className="w-full rounded-xl border px-3 py-2 outline-none focus:ring"
                     value={draft.ruc}
                     onChange={(e) => handleChange("ruc", e.target.value.replace(/[^0-9]/g, ""))}
                     placeholder="13 dígitos"/>
            </Field>
            <Field label="Dirección">
              <input className="w-full rounded-xl border px-3 py-2 outline-none focus:ring"
                     value={draft.address ?? ""}
                     onChange={(e) => handleChange("address", e.target.value)}
                     placeholder="Opcional"/>
            </Field>

            <div className="col-span-full mt-2 flex gap-2">
              <button type="submit" className="rounded-xl bg-black px-4 py-2 text-white shadow hover:opacity-90" disabled={loading}>
                {isEditing ? "Guardar cambios" : "Crear cliente"}
              </button>
              {isEditing && (
                <button type="button" onClick={resetForm} className="rounded-xl border px-4 py-2">Cancelar</button>
              )}
            </div>
          </form>
        </div>

        <div className="overflow-hidden rounded-2xl bg-white shadow">
          <CustomerTable
            rows={filtered}
            loading={loading}
            onEdit={startEdit}
            onRemove={remove}
          />
        </div>

        <footer className="mt-8 text-center text-xs text-gray-500">
          React 18 · CRUD de Clientes · LocalStorage demo
        </footer>
      </div>
    </div>
  );
}
