import { useQuery } from "@tanstack/react-query";
import { testAPI } from "../services/test.service";

export const useTestAPI = () => {
  return useQuery({
    queryKey: ["test"],
    queryFn: testAPI,
  });
};
