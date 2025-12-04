import sqlite3

def get_db():
    conn = sqlite3.connect("resumes.db")
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_db()
    conn.execute("""
        CREATE TABLE IF NOT EXISTS resumes (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            filename TEXT,
            full_text TEXT,
            skills TEXT,
            experience TEXT,
            education TEXT
        )
    """)
    conn.commit()
    conn.close()
