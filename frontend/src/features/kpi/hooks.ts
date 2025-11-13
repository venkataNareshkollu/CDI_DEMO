import { useQuery } from "@tanstack/react-query";
import client from "../../api/client";
import { api } from "../../api/endpoints";
import { mapAvgLOS } from "../../api/adapters";
import type { AvgLOSResponse } from "../../api/types";

export function useAvgLOS(user_id: string) {
  return useQuery({
    queryKey: ["avg-los", user_id],
    queryFn: async () => {
      const { data } = await client.get<AvgLOSResponse>(api.kpi.avgLos({ user_id }));
      return mapAvgLOS(data);
    },
    enabled: !!user_id,
  });
}
