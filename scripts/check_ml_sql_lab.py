"""Check internal SQL regression fixture and source-led curriculum against isolated CI PostgreSQL.

Never run against the application database; this script requires the disposable
ml_sql_lab service provisioned by the quality workflow.
"""
import json
import os
from pathlib import Path

import pandas as pd
import psycopg
from sqlalchemy import URL, create_engine, text

ROOT = Path(__file__).resolve().parents[1]
course = json.loads((ROOT / "content/courses/ml-foundations.json").read_text(encoding="utf-8"))
# Internal regression fixture only; never published as learner content.
# Verify the replacement curriculum does not expose the retired fixture.
for item in [*course["lessons"], *course["practice"]]:
    assert "2025-02-01" not in item["body"]
    assert "ml_sql_lab" not in item["body"]
for lesson_id in ("ml-foundations-db-postgres-lab", "ml-foundations-sql-ml-features", "ml-foundations-sql-feature-extra"):
    lesson = next(item for item in [*course["lessons"], *course["practice"]] if item["id"] == lesson_id)
    for task in lesson["tasks"]:
        if task["type"] == "practice":
            assert task["provenance"]["kind"] in ("exercise", "author_lab", "author_example")
            assert task["provenance"]["url"] in task["text"]
users_csv = """user_id,city,registered_on
1,Almaty,2024-12-01
2,Astana,2024-12-01
3,Almaty,2024-12-01
4,Karaganda,2025-02-05"""
orders_csv = """order_id,user_id,ordered_on,amount
101,1,2024-12-20,50
102,1,2025-01-10,100
103,1,2025-01-25,300
104,1,2025-02-01,999
105,2,2025-01-20,80
106,4,2025-02-06,200"""

password = os.environ["LAB_DB_PASSWORD"]
port = int(os.environ["LAB_DB_PORT"])
db = dict(host="127.0.0.1", port=port, dbname="ml_sql_lab", user="postgres", password=password)
with psycopg.connect(**db) as conn, conn.cursor() as cur:
    cur.execute("CREATE TABLE users (user_id integer PRIMARY KEY, city text NOT NULL, registered_on date NOT NULL)")
    cur.execute("""CREATE TABLE orders (order_id integer PRIMARY KEY,
        user_id integer NOT NULL REFERENCES users(user_id), ordered_on date NOT NULL,
        amount numeric(10,2) NOT NULL CHECK (amount >= 0))""")
    with cur.copy("COPY users FROM STDIN WITH (FORMAT csv, HEADER true)") as copy:
        copy.write(users_csv + "\n")
    with cur.copy("COPY orders FROM STDIN WITH (FORMAT csv, HEADER true)") as copy:
        copy.write(orders_csv + "\n")
    assert cur.execute("SELECT COUNT(*) FROM users").fetchone() == (4,)
    assert cur.execute("SELECT COUNT(*), SUM(amount) FROM orders").fetchone() == (6, 1729)

with psycopg.connect(**db) as conn:
    conn.execute("INSERT INTO users VALUES (99, 'Test', '2025-01-01')")
    conn.execute("UPDATE users SET city = 'Updated' WHERE user_id = 99")
    conn.execute("DELETE FROM users WHERE user_id = 99")
    conn.execute("UPDATE users SET city = 'Test' WHERE user_id = 1")
    conn.rollback()
    assert conn.execute("SELECT city FROM users WHERE user_id = 1").fetchone() == ("Almaty",)
    assert conn.execute("SELECT COUNT(*) FROM users WHERE user_id = 99").fetchone() == (0,)
    try:
        conn.execute("INSERT INTO orders VALUES (999, 9999, '2025-01-01', 10)")
    except psycopg.errors.ForeignKeyViolation:
        conn.rollback()
    else:
        raise AssertionError("Invalid user reference was accepted")
    try:
        conn.execute("INSERT INTO orders VALUES (999, 1, '2025-01-01', -1)")
    except psycopg.errors.CheckViolation:
        conn.rollback()
    else:
        raise AssertionError("Negative purchase amount was accepted")

engine = create_engine(URL.create("postgresql+psycopg", username="postgres", password=password,
                                 host="127.0.0.1", port=port, database="ml_sql_lab"))
features = text("""
WITH history AS (
    SELECT user_id, COUNT(order_id) AS total_orders, AVG(amount) AS avg_order,
           COUNT(*) FILTER (WHERE ordered_on >= DATE '2025-02-01' - INTERVAL '30 days') AS orders_last_30d,
           MAX(ordered_on) AS last_order
    FROM orders WHERE ordered_on < DATE '2025-02-01' GROUP BY user_id
)
SELECT u.user_id, COALESCE(h.total_orders, 0) AS total_orders, h.avg_order,
       COALESCE(h.orders_last_30d, 0) AS orders_last_30d,
       DATE '2025-02-01' - h.last_order AS days_since_purchase,
       CASE WHEN h.total_orders > 0 THEN 1 ELSE 0 END AS has_orders
FROM users u LEFT JOIN history h ON u.user_id = h.user_id
WHERE u.registered_on < DATE '2025-02-01' ORDER BY u.user_id
""")
with engine.connect() as conn:
    orders = pd.read_sql_query(text("SELECT * FROM orders ORDER BY order_id"), conn)
    assert orders.shape == (6, 4)
    assert orders.amount.sum() == 1729
    df = pd.read_sql_query(features, conn)
    assert df.user_id.tolist() == [1, 2, 3]
    assert df.total_orders.tolist() == [3, 1, 0]
    assert df.avg_order.iloc[:2].tolist() == [150, 80] and pd.isna(df.avg_order.iloc[2])
    assert df.orders_last_30d.tolist() == [2, 1, 0]
    assert df.days_since_purchase.iloc[:2].tolist() == [7, 12] and pd.isna(df.days_since_purchase.iloc[2])
    assert df.has_orders.tolist() == [1, 1, 0]
    conn.execute(text("UPDATE orders SET amount = 99999 WHERE order_id = 104"))
    pd.testing.assert_frame_equal(df, pd.read_sql_query(features, conn))
    conn.rollback()

    events = conn.execute(text("""
        SELECT LAG(ordered_on) OVER w, LEAD(ordered_on) OVER w,
               CAST(DATE_TRUNC('month', ordered_on) AS date),
               SUM(amount) OVER (w ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)
        FROM orders WHERE user_id = 1 AND ordered_on < DATE '2025-02-01'
        WINDOW w AS (ORDER BY ordered_on, order_id) ORDER BY ordered_on, order_id
    """)).all()
    assert [row[3] for row in events] == [50, 150, 450]
    assert [str(row[0]) for row in events] == ["None", "2024-12-20", "2025-01-10"]
    assert [str(row[1]) for row in events] == ["2025-01-10", "2025-01-25", "None"]
    assert [str(row[2]) for row in events] == ["2024-12-01", "2025-01-01", "2025-01-01"]
    for operator, expected in [("UNION", [1, 3]), ("UNION ALL", [1, 1, 3])]:
        ids = conn.execute(text(f"SELECT user_id FROM users WHERE city = 'Almaty' {operator} SELECT user_id FROM users WHERE user_id = 1 ORDER BY user_id")).scalars().all()
        assert ids == expected
engine.dispose()
print("PostgreSQL / pandas lab, constraints, rollback, event exercises and point-in-time checks passed.")
