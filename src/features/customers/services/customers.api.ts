import { supabase } from "../../../lib/supabase/supabaseClient";
import type {
  Customer,
  PaginatedResponse,
  PostableCustomer,
  UpdatableCustomer,
} from "../../../types/global.types";
import type { GetCustomersFilterType } from "../types";

const PAGE_COUNT = 10;

export async function getCustomers(
  { search, page = 1, pageCount = PAGE_COUNT }: GetCustomersFilterType = {},
  all: boolean = false,
): Promise<Customer[] | PaginatedResponse<Customer[]>> {
  let query = supabase
    .from("customers_with_full_name")
    .select("*")
    .is("deleted_at", null);

  if (search) query = query.ilike("full_name", `%${search}%`);
  if (!all) {
    const from = (page - 1) * pageCount;
    const to = from + pageCount - 1;
    query = query.range(from, to);
  }

  const { data, count, error } = await query;
  if (error) throw error;
  if (all) return data;
  return {
    data,
    currentPage: page,
    totalPages: count ? Math.ceil(count / pageCount) : null,
    totalCount: count,
  };
}

export async function getCustomerById(id: string): Promise<Customer> {
  const { data, error } = await supabase
    .from("customers_with_full_name")
    .select("*")
    .is("deleted_at", null)
    .eq("id", id)
    .single();
  if (error) throw error;
  return data;
}

export async function createCustomer(
  payload: PostableCustomer,
): Promise<Customer> {
  const { data, error } = await supabase
    .from("customers")
    .insert(payload)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function updateCustomer(
  id: string,
  payload: UpdatableCustomer,
): Promise<Customer> {
  const { data, error } = await supabase
    .from("customers")
    .update(payload)
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function deleteCustomer(id: string): Promise<Customer> {
  const deletedAt = new Date().toISOString();
  const data = await updateCustomer(id, { deleted_at: deletedAt });
  return data;
}
