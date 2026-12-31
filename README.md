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
npm run dev -- --port 5173 --strictPort
```

Web uygulaması: http://localhost:5173

### Modeli Yeniden Eğitme

Deneylerin gerçekleştirildiği ortam:

- Windows 11
- Python 3.10.0
- Scikit-learn 1.7.2
- Node.js 26.5.0
- npm 12.0.2

Python bağımlılıklarının sürümleri requirements.txt,
frontend bağımlılıklarının sürümleri package-lock.json
dosyasında sabitlenmiştir.

#### Veri Seti

Veri seti aşağıdaki konumda bulunmalıdır:

`data/raw/sqli_dataset.csv`

Kaynak: https://doi.org/10.17632/sx84kj3xfz.1

Lisans: CC BY 4.0

SHA-256:
`0CBE84D443AE3C9B0CBF364C796AB255A72B7CA7137688E79C9A751BE092BB95`

#### Notebook Çalıştırma Sırası

1. Python sanal ortamını etkinleştirin.
2. requirements.txt içerisindeki bağımlılıkları yükleyin.
3. VS Code veya Jupyter Notebook ile .venv ortamını
   kernel olarak seçin.
4. 01_data_analysis.ipynb dosyasını açın.
5. Restart Kernel ve Run All işlemlerini gerçekleştirin.
6. 02_model_development.ipynb dosyasında aynı işlemleri
   gerçekleştirin.

Veri ayrımı ve ilgili model algoritmalarında
random_state=42 kullanılmıştır.

TF-IDF dönüştürücüsü yalnızca eğitim verileri üzerinde
eğitilerek veri sızıntısı önlenmiştir.

Yeniden eğitim sonucunda aşağıdaki dosyalar güncellenir:

- models/sqli_model.joblib
- models/metrics.json

Beklenen veri dağılımı:

| Veri kümesi | Kayıt sayısı |
|---|---:|
| Ham veri | 64.172 |
| Temizlenmiş veri | 64.170 |
| Eğitim | 44.919 |
| Doğrulama | 9.625 |
| Test | 9.626 |

Donanım ve çalışma ortamına bağlı olarak eğitim ve
tahmin süreleri farklılık gösterebilir.

Hazır eğitilmiş model teslim paketinde bulunduğundan
web uygulamasını çalıştırmak için yeniden eğitim
yapılması zorunlu değildir.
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