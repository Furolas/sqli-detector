import sqlite3

from pathlib import Path
from contextlib import contextmanager


DATABASE_PATH = Path(__file__).resolve().parent / "history.db"


@contextmanager
def get_connection():

    connection = sqlite3.connect(DATABASE_PATH)

    connection.row_factory = sqlite3.Row

    try:
        with connection:
            yield connection
    finally:
        connection.close()


def initialize_database():

    with get_connection() as connection:

        connection.execute("""
            CREATE TABLE IF NOT EXISTS analysis_history (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                query TEXT NOT NULL,
                prediction INTEGER NOT NULL,
                label TEXT NOT NULL,
                is_attack INTEGER NOT NULL,
                confidence REAL NOT NULL,
                attack_probability REAL NOT NULL,
                risk_level TEXT NOT NULL,
                suspicious_elements TEXT NOT NULL,
                created_at TEXT NOT NULL
            )
        """)