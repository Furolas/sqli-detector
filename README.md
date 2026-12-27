# SQL Injection Detection System

Makine öğrenmesi tabanlı SQL Injection tespit ve analiz uygulaması.

## Projenin Amacı

SQL sorgularının zararlı veya normal olarak sınıflandırılması için üç farklı makine öğrenmesi algoritmasının karşılaştırılması ve en başarılı modelin web tabanlı bir uygulama üzerinden kullanılmasıdır.

## Özellikler

- Gerçek zamanlı SQL Injection ön değerlendirmesi
- Ayrıntılı sorgu analizi
- Model güven skoru ve risk seviyesi
- Kural tabanlı şüpheli unsur tespiti
- Model performans karşılaştırması
- Analiz geçmişi, arama ve filtreleme
- Analiz geçmişini temizleme

## Kullanılan Teknolojiler

- Python 3.10
- Scikit-learn 1.7.2
- Pandas, NumPy, Matplotlib, Seaborn
- Jupyter Notebook
- FastAPI ve Uvicorn
- SQLite
- React, TypeScript ve Vite
- Recharts
- Pytest ve ESLint

## Veri Seti

Normal & Malicious SQLi — Mendeley Data

Kaynak: https://doi.org/10.17632/sx84kj3xfz.1

Lisans: CC BY 4.0

- Ham veri seti: 64.172 kayıt
- Ön işleme sonrası: 64.170 kayıt
- Eğitim: %70
- Doğrulama: %15
- Test: %15

Özellik çıkarımı için karakter tabanlı TF-IDF yöntemi kullanılmıştır.

## Model Sonuçları

| Model | Validation Accuracy | Validation F1-Score |
|---|---:|---:|
| Logistic Regression | %99,8338 | %99,8608 |
| Multinomial Naive Bayes | %94,4935 | %95,4506 |
| Random Forest | %99,8649 | %99,8869 |

Random Forest, F1-Score ve Recall değerleri dikkate alınarak seçilmiştir.

### Nihai Test Performansı

| Metrik | Sonuç |
|---|---:|
| Accuracy | %99,8442 |
| Precision | %99,7396 |
| Recall | %100 |
| F1-Score | %99,8696 |
| ROC-AUC | %99,9654 |

Sonuçlar kullanılan veri setinin ayrılmış test kümesine aittir. Gerçek dünya saldırılarında aynı performans garanti edilmez.

## Kurulum

### Backend

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python -m uvicorn backend.main:app --reload
```

API: http://127.0.0.1:8000

Swagger: http://127.0.0.1:8000/docs

### Frontend

Ayrı bir terminalde:

```powershell
cd frontend
npm ci
npm run dev
```

Web uygulaması: http://localhost:5173

### Modeli Yeniden Eğitme

Veri setini kaynak bağlantısından indirerek `data/raw/sqli_dataset.csv` konumuna yerleştirin.

Sırasıyla aşağıdaki notebook dosyalarını çalıştırın:

1. `notebooks/01_data_analysis.ipynb`
2. `notebooks/02_model_development.ipynb`

## Testler

Backend:

```powershell
python -m pytest tests/ -v
```

Frontend:

```powershell
cd frontend
npm run build
npm run lint
```

Backend otomatik testleri: 12/12 başarılı.

## API Endpoint'leri

| Method | Endpoint |
|---|---|
| GET | /api/health |
| POST | /api/analyze |
| POST | /api/preview |
| GET | /api/models/metrics |
| GET | /api/history |
| DELETE | /api/history |

## Sınırlılıklar

Uygulama eğitim ve araştırma amacıyla geliştirilmiştir. Kullanıcı sorguları çalıştırılmaz, yalnızca metin olarak analiz edilir. Model tahmini gerçek bir web uygulamasında kullanılan parametreli sorguların ve diğer güvenlik önlemlerinin yerini tutmaz.