import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { UpdatableCustomer } from "../../../types/global.types";
import { customersQueryKeys } from "../queryKeys";
import { updateCustomer } from "../services/customers.api";

interface UpdateVariables {
  id: string;
  payload: UpdatableCustomer;
}

function UseUpdateCustomer() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }: UpdateVariables) =>
      updateCustomer(id, payload),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: customersQueryKeys.all,
      });
      queryClient.invalidateQueries({
        queryKey: customersQueryKeys.single(variables.id),
      });
    },
  });
}

export default UseUpdateCustomer;
    