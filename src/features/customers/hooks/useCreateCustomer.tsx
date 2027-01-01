import { useMutation, useQueryClient } from "@tanstack/react-query";
import { customersQueryKeys } from "../queryKeys";
import { createCustomer } from "../services/customers.api";

function UseCreateCustomer() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createCustomer,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: customersQueryKeys.all });
    },
  });
}

export default UseCreateCustomer;
