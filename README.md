
# Stock Analiser — React + Django + ML

## What’s inside
- **Backend**: `stock_analiser_backend` (Django REST, JWT auth, yfinance, ML forecast)
- **Frontend**: `stock-analiser-frontend` (React + Vite + Tailwind + Recharts)

---
## 1) Backend setup (Windows, macOS, Linux)
```bash
cd stock_analiser_backend
python -m venv venv
# Windows
venv\Scripts\activate
# macOS/Linux
# source venv/bin/activate

pip install -r requirements.txt

python manage.py makemigrations
python manage.py migrate
python manage.py runserver 8000
```
Keep this terminal running.

---
## 2) Frontend setup
In a new terminal:
```bash
cd stock-analiser-frontend
npm install
npm run dev
```
Open the printed **Local** URL (usually http://localhost:5173).

---
## 3) App flow
1. **Sign up** → auto login → JWT tokens stored in `localStorage`.
2. **Historical Graph**: enter a ticker like `RELIANCE` (or `RELIANCE.NS`) → 1Y close chart.
3. **1-Month Prediction**: enter ticker + days (default 22 business days). Overlays predicted line.
4. **News**: latest headlines from Yahoo Finance for your ticker.
5. **Indian Stocks by Price**: filters a NIFTY50 list by current price range.

**Notes**
- Frontend expects backend at `http://localhost:8000` (see `src/services/api.js`).
- CORS allows `http://localhost:5173` by default (see Django `settings.py`).
- Indian tickers: enter without suffix (e.g., `TCS`, `RELIANCE`, `SBIN`). Backend appends `.NS` automatically.
- Extend `api/tickers_in.py` to add more tickers.
- This is an educational ML forecaster (Ridge on lag features); not financial advice.
