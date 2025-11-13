import snowflake.connector
from os import getenv
from dotenv import load_dotenv

load_dotenv()

def get_connection():
    """Establish reusable Snowflake connection"""
    return snowflake.connector.connect(
        user=getenv("SNOWFLAKE_USER"),
        password=getenv("SNOWFLAKE_PASSWORD"),
        account=getenv("SNOWFLAKE_ACCOUNT"),
        warehouse=getenv("SNOWFLAKE_WAREHOUSE"),
        database=getenv("SNOWFLAKE_DATABASE"),
        schema=getenv("SNOWFLAKE_SCHEMA"),
    )

def execute_query(query: str, params: dict = None):
    """Safely execute SQL and return list of dicts"""
    conn = get_connection()
    cur = conn.cursor()
    try:
        cur.execute(query, params or {})
        cols = [c[0] for c in cur.description]
        rows = cur.fetchall()
        return [dict(zip(cols, row)) for row in rows]
    finally:
        cur.close()
        conn.close()
