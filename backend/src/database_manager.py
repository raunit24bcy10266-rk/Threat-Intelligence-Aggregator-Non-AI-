import sqlite3


class DatabaseManager:

    def __init__(self):

        self.connection = sqlite3.connect(
            "database/threat_intel.db",
            check_same_thread=False
        )

        self.cursor = self.connection.cursor()

        self.create_table()

    def create_table(self):

        self.cursor.execute("""
        CREATE TABLE IF NOT EXISTS indicators (

            id INTEGER PRIMARY KEY AUTOINCREMENT,

            indicator TEXT,

            type TEXT,

            source TEXT,

            severity TEXT,

            category TEXT

        )
        """)

        self.connection.commit()

    def insert_indicator(self, item):

        self.cursor.execute(
            """
            INSERT INTO indicators
            (
                indicator,
                type,
                source,
                severity,
                category
            )
            VALUES (?, ?, ?, ?, ?)
            """,
            (
                item["indicator"],
                item["type"],
                item["source"],
                item["severity"],
                item["category"]
            )
        )

        self.connection.commit()

    def get_all(self):

        self.cursor.execute(
            "SELECT * FROM indicators"
        )

        return self.cursor.fetchall()