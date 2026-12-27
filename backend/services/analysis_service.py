import re

from backend.services.model_service import model_service


class AnalysisService:

    def calculate_risk(self, probability: float):

        if probability >= 0.80:
            return "HIGH"

        if probability >= 0.30:
            return "MEDIUM"

        return "LOW"

    def find_suspicious_elements(self, query: str):

        patterns = {
            "SQL yorum işareti": r"--|/\*|\*/",
            "UNION anahtar kelimesi": r"\bUNION\b",
            "SLEEP fonksiyonu": r"\bSLEEP\s*\(",
            "Tek tırnak": r"'",
            "Çift tırnak": r'"',
            "Noktalı virgül": r";"
        }

        suspicious_elements = []

        for description, pattern in patterns.items():

            if re.search(pattern, query, re.IGNORECASE):
                suspicious_elements.append(description)

        return suspicious_elements

    def preview(self, query: str):

        result = model_service.predict(query)

        result["risk_level"] = self.calculate_risk(
            result["attack_probability"]
        )

        return result

    def analyze(self, query: str):

        result = self.preview(query)

        result["query"] = query

        result["suspicious_elements"] = (
            self.find_suspicious_elements(query)
        )

        return result


analysis_service = AnalysisService()