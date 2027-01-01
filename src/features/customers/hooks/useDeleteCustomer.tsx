import { useMutation, useQueryClient } from "@tanstack/react-query";
import { customersQueryKeys } from "../queryKeys";
import { deleteCustomer } from "../services/customers.api";

function UseDeleteCustomer() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteCustomer,
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({
        queryKey: customersQueryKeys.all,
      });
      queryClient.invalidateQueries({
        queryKey: customersQueryKeys.single(id),
      });
    },
  });
}

export default UseDeleteCustomer;
