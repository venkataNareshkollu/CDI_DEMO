from fastapi import APIRouter, Query
from app.services.snowflake_service import execute_query

router = APIRouter(prefix="/api/kpi", tags=["KPI"])

@router.get("/metrics")
async def get_kpi_metrics(
    user_id: str = Query(..., description="CDI User ID"),
    start_date: str = Query(...),
    end_date: str = Query(...)
):
    query = """
        SELECT
            AVG(LOS) AS AVG_LOS,
            AVG(GMLOS) AS AVG_GMLOS,
            COUNT(*) AS TOTAL_CASES
        FROM HSP_ADMISSIONS
        WHERE CDI_USER_ID = %s
          AND DISCH_DATE BETWEEN %s AND %s
    """
    result = execute_query(query, (user_id, start_date, end_date))
    
    if not result:
        return {
            "CDI_USER_ID": user_id,
            "AVG_LOS": 0,
            "AVG_GMLOS": 0,
            "TOTAL_CASES": 0
        }
    
    row = result[0]
    return {
        "CDI_USER_ID": user_id,
        "AVG_LOS": row.get("AVG_LOS") or 0,
        "AVG_GMLOS": row.get("AVG_GMLOS") or 0,
        "TOTAL_CASES": row.get("TOTAL_CASES") or 0
    }
