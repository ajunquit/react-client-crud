import React from "react";
import type { Customer } from "../../../core/domain/customers/Customer";

export function CustomerTable({
  rows, loading, onEdit, onRemove,
}: {
  rows: Customer[];
  loading: boolean;
  onEdit: (c: Customer) => void;
  onRemove: (id: string) => void;
}) {
  return (
    <table className="min-w-full">
      <thead className="bg-gray-100 text-left text-sm">
        <tr>
          <Th>Nombre</Th>
          <Th>Email</Th>
          <Th>Teléfono</Th>
          <Th>RUC</Th>
          <Th>Dirección</Th>
          <Th className="text-right">Acciones</Th>
        </tr>
      </thead>
      <tbody>
        {loading ? (
          <tr><td className="p-4" colSpan={6}>Cargando…</td></tr>
        ) : rows.length === 0 ? (
          <tr><td className="p-4" colSpan={6}>No hay clientes</td></tr>
        ) : (
          rows.map(c => (
            <tr key={c.id} className="border-t">
              <Td>{c.name}</Td>
              <Td>{c.email}</Td>
              <Td>{c.phone}</Td>
              <Td>{c.ruc}</Td>
              <Td>{c.address ?? "—"}</Td>
              <Td className="text-right">
                <div className="flex justify-end gap-2">
                  <button className="rounded-xl border px-3 py-1 text-sm" onClick={() => onEdit(c)}>Editar</button>
                  <button className="rounded-xl bg-red-600 px-3 py-1 text-sm text-white" onClick={() => onRemove(c.id)}>Eliminar</button>
                </div>
              </Td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}

// Primitivas para tabla
export function Th({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <th className={`p-3 font-medium ${className}`}>{children}</th>;
}
export function Td({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <td className={`p-3 align-top text-sm ${className}`}>{children}</td>;
}
