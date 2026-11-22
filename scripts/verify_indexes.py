import sqlite3
conn = sqlite3.connect('backend/career_iq.db')
c = conn.cursor()
c.execute("SELECT name FROM sqlite_master WHERE type='index' AND name LIKE 'ix_%'")
indexes = [r[0] for r in c.fetchall()]
print(f"Total custom indexes: {len(indexes)}")
for idx in sorted(indexes):
    print(f"  ✓ {idx}")
conn.close()
