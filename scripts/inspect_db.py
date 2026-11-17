import sqlite3

def check_db():
    conn = sqlite3.connect('backend/career_iq.db')
    cursor = conn.cursor()
    cursor.execute("SELECT name FROM sqlite_master WHERE type='table';")
    tables = [r[0] for r in cursor.fetchall()]
    print(f'Actual SQLite Tables in career_iq.db: {len(tables)}')
    for t in sorted(tables):
        try:
            cursor.execute(f'SELECT count(*) FROM "{t}";')
            cnt = cursor.fetchone()[0]
            print(f'  {t}: {cnt} rows')
        except Exception as e:
            print(f'  {t}: Error: {e}')

if __name__ == '__main__':
    check_db()

