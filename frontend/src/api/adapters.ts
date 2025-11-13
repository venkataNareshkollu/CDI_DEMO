import type { AvgLOSResponse } from "./types";

export const mapAvgLOS = (dto: AvgLOSResponse) => ({
  userId: dto.CDI_USER_ID,
  avgLOS: dto.AVG_LOS,
  avgGMLOS: dto.AVG_GMLOS,
});
