import type { GetCustomersFilterType } from "./types";

export const customersQueryKeys = {
  all: ["customers"] as const,
  single: (id: string) => ["customers", id] as const,
  withFilter: (filter: GetCustomersFilterType) =>
    ["customers", filter] as const,
};
