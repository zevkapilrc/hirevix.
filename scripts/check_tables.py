import sqlite3

conn = sqlite3.connect("career_iq.db")
cursor = conn.cursor()
cursor.execute("SELECT name FROM sqlite_master WHERE type='table'")
tables = [row[0] for row in cursor.fetchall()]
print("Tables count:", len(tables))
contact_tables = [t for t in tables if "contact" in t.lower()]
print("Contact tables:", contact_tables)
conn.close()
