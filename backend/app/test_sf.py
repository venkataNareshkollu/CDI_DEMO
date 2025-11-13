import snowflake.connector

# ✅ Replace these with your real values from your Snowflake account
conn = snowflake.connector.connect(
    user='nkollu',                   # your username
    password='9959Knv@16799959',         # your actual Snowflake password
    account='BVSZQPQ-GI46100',         # from your Snowflake URL (e.g. abcd1234.us-east-1)
    warehouse='COMPUTE_WH',               # your warehouse name
    database='DEMO_DB',                   # your database
    schema='PUBLIC'                       # your schema
)

print("✅ Connected successfully!")

# optional: run a small query
cur = conn.cursor()
cur.execute("SELECT * FROM HSP_ADMISSIONS;")

print(cur.fetchall())


