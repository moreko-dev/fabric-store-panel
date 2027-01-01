import type { Database } from "../lib/supabase/database.types";

type Table = Database["public"]["Tables"];
type GetTableRowType<K extends keyof Table> = Table[K]["Row"];
type Postable<O extends object, K extends string = ""> = Omit<
  O,
  "id" | "created_at" | "updated_at" | K
>;

export type PaginatedResponse<K> = {
  data: K;
  totalCount: number | null;
  totalPages: number | null;
  currentPage: number | null;
};

export type Customer = GetTableRowType<"customers">;
export type PostableCustomer = Postable<Customer>;
export type UpdatableCustomer = Partial<Postable<Customer>>;

export type CustomerPhone = GetTableRowType<"customer_phones">;
export type PostableCustomerPhone = Postable<CustomerPhone>;
export type UpdatableCustomerPhone = Partial<Postable<CustomerPhone>>;
