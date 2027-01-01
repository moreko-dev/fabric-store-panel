import { useQuery } from "@tanstack/react-query";
import { customersQueryKeys } from "../queryKeys";
import { getCustomers } from "../services/customers.api";
import type { GetCustomersFilterType } from "../types";

function useCustomers(
  filters: GetCustomersFilterType = {},
  all: boolean = false,
) {
  return useQuery({
    queryKey: customersQueryKeys.withFilter(filters),
    queryFn: () => getCustomers(filters, all),
  });
}

export default useCustomers;
