import sqlite3
import os


class DatabaseManager:

    def __init__(self):

        # Create database folder if it doesn't exist
        os.makedirs("database", exist_ok=True)

        # Database path
        db_path = os.path.join("database", "threat_intel.db")

        # Connect to SQLite database
        self.connection = sqlite3.connect(
            db_path,
            check_same_thread=False
        )

        self.cursor = self.connection.cursor()

        # Create table
        self.create_table()

    def create_table(self):

        self.cursor.execute("""
            CREATE TABLE IF NOT EXISTS indicators (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                indicator TEXT,
                type TEXT,
                source TEXT,
                severity TEXT
            )
        """)

        self.connection.commit()

    def insert_indicator(
        self,
        indicator,
        indicator_type,
        source="local",
        severity="LOW"
    ):

        self.cursor.execute("""
            INSERT INTO indicators
            (indicator, type, source, severity)
            VALUES (?, ?, ?, ?)
        """, (
            indicator,
            indicator_type,
            source,
            severity
        ))

        self.connection.commit()

    def get_all_indicators(self):

        self.cursor.execute(
            "SELECT * FROM indicators"
        )

        return self.cursor.fetchall()

    def close(self):

        self.connection.close()