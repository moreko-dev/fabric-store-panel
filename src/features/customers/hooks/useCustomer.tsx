import { useQuery } from "@tanstack/react-query";
import { customersQueryKeys } from "../queryKeys";
import { getCustomerById } from "../services/customers.api";

function useCustomer(id: string) {
  return useQuery({
    queryKey: customersQueryKeys.single(id),
    queryFn: () => getCustomerById(id),
    enabled: !!id,
  });
}

export default useCustomer;
