import { useQuery } from "@tanstack/react-query";
import { api } from "@/services/api";

export const useTours = () => {
  return useQuery({
    queryKey: ["tours"],
    queryFn: async () => {
      const res = await api.get("/tours");
      return res.data;
    },
  });
};