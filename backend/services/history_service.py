import json

from datetime import datetime, timezone
from backend.database.connection import get_connection


class HistoryService:

    def save(self, result: dict):

        with get_connection() as connection:

            connection.execute("""
                INSERT INTO analysis_history (
                    query,
                    prediction,
                    label,
                    is_attack,
                    confidence,
                    attack_probability,
                    risk_level,
                    suspicious_elements,
                    created_at
                )
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
            """, (
                result["query"],
                result["prediction"],
                result["label"],
                int(result["is_attack"]),
                result["confidence"],
                result["attack_probability"],
                result["risk_level"],
                json.dumps(
                    result["suspicious_elements"],
                    ensure_ascii=False
                ),
                datetime.now(timezone.utc).isoformat()
            ))

    def get_all(self, search=None, label=None):

        sql = "SELECT * FROM analysis_history WHERE 1=1"
        parameters = []

        if search:
            sql += " AND INSTR(LOWER(query), LOWER(?)) > 0"
            parameters.append(search)

        if label:
            sql += " AND label = ?"
            parameters.append(label)

        sql += " ORDER BY id DESC"

        with get_connection() as connection:

            rows = connection.execute(
                sql, parameters
            ).fetchall()

        history = []

        for row in rows:

            item = dict(row)

            item["is_attack"] = bool(item["is_attack"])

            item["suspicious_elements"] = json.loads(
                item["suspicious_elements"]
            )

            history.append(item)

        return history

    def clear(self):

        with get_connection() as connection:

            cursor = connection.execute(
                "DELETE FROM analysis_history"
            )

            return cursor.rowcount


history_service = HistoryService()