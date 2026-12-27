from pathlib import Path
import joblib


MODEL_PATH = (
    Path(__file__).resolve().parents[2]
    / "models"
    / "sqli_model.joblib"
)


class ModelService:

    def __init__(self):
        self.model = joblib.load(MODEL_PATH)

    def predict(self, query: str):

        prediction = int(self.model.predict([query])[0])

        probabilities = self.model.predict_proba([query])[0]

        classes = list(self.model.classes_)

        confidence = float(
            probabilities[classes.index(prediction)]
        )

        attack_probability = float(
            probabilities[classes.index(1)]
        )

        return {
            "prediction": prediction,
            "label": "Malicious" if prediction == 1 else "Normal",
            "is_attack": prediction == 1,
            "confidence": round(confidence, 4),
            "attack_probability": round(attack_probability, 4)
        }


model_service = ModelService()