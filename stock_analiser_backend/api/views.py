
from datetime import datetime
import pandas as pd
from rest_framework import permissions
from rest_framework.response import Response
from rest_framework.views import APIView
import yfinance as yf
from rest_framework.permissions import IsAuthenticated


from .serializers import RegisterSerializer
from .ml import predict_next_days
from .tickers_in import NIFTY50, to_instrument

class RegisterView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        serializer = RegisterSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response({"message": "User registered"}, status=201)
        return Response(serializer.errors, status=400)

# class HistoricalView(APIView):
#     def get(self, request, ticker):
#         period = request.query_params.get("period", "1y")
#         interval = request.query_params.get("interval", "1d")
#         t = to_instrument(ticker)
#         try:
#             df = yf.download(t, period=period, interval=interval, progress=False)
#             if df.empty:
#                 print(df.head())
#                 return Response({"error": "No data found"}, status=404)
#             out = [{"date": d.strftime("%Y-%m-%d"), "close": round(float(c), 4)}
#                    for d, c in zip(df.index, df["Close"])]
#             return Response({"ticker": t, "data": out})
#         except Exception as e:
#             return Response({"error": str(e)}, status=500)
        
# import logging
# logger = logging.getLogger(__name__)

# class HistoricalView(APIView):
#     def get(self, request, ticker):
#         period = request.query_params.get("period", "1y")
#         interval = request.query_params.get("interval", "1d")
#         t = to_instrument(ticker)
#         try:
#             df = yf.download(t, period=period, interval=interval, progress=False)
#             if df.empty:
#                 return Response({"error": f"No data found for {t}"}, status=404)

#             out = [{"date": d.strftime("%Y-%m-%d"), "close": round(float(c), 4)}
#                    for d, c in zip(df.index, df["Close"])]
#             return Response({"ticker": t, "data": out})
#         except Exception as e:
#             logger.exception("Error fetching data for %s", t)   # logs traceback
#             return Response({"error": str(e)}, status=500)/


# class HistoricalView(APIView):
#     def get(self, request, ticker):
#         period = request.query_params.get("period", "1y")
#         interval = request.query_params.get("interval", "1d")
#         t = to_instrument(ticker)
#         try:
#             df = yf.download(t, period=period, interval=interval, progress=False)

#             if df.empty:
#                 return Response({"error": f"No data found for {t}"}, status=404)

#             # Handle MultiIndex columns (happens with NSE tickers)
#             if isinstance(df.columns, pd.MultiIndex):
#                 closes = df["Close"][t]
#             else:
#                 closes = df["Close"]

#             out = [{"date": d.strftime("%Y-%m-%d"), "close": round(float(c), 4)}
#                    for d, c in zip(df.index, closes.dropna())]

#             return Response({"ticker": t, "data": out})
#         except Exception as e:
#             return Response({"error": str(e)}, status=500)

# class HistoricalView(APIView):
#     def get(self, request, ticker):
#         t = to_instrument(ticker)
#         try:
#             # ✅ Get full 3 years history
#             df = yf.download(t, period="3y", interval="1d", progress=False, auto_adjust=False)

#             if df.empty:
#                 return Response({"error": f"No data found for {t}"}, status=404)

#             target_col = "Adj Close" if "Adj Close" in df.columns else "Close"

#             if isinstance(df.columns, pd.MultiIndex):
#                 closes = df[target_col][t]
#             else:
#                 closes = df[target_col]

#             closes = pd.to_numeric(closes, errors="coerce").dropna()

#             if closes.empty:
#                 return Response({"error": f"No closing prices found for {t}"}, status=404)

#             # ✅ Full historical series
#             history = [
#                 {"date": d.strftime("%Y-%m-%d"), "close": round(float(c), 4)}
#                 for d, c in zip(closes.index, closes.values)
#             ]

#             return Response({"ticker": t, "history": history})

#         except Exception as e:
#             import traceback
#             traceback.print_exc()
#             return Response({"error": str(e)}, status=500)

# class HistoricalView(APIView):
#     def get(self, request, ticker):
#         range_map = {
#             "1M": "1mo",
#             "3M": "3mo",
#             "6M": "6mo",
#             "1Y": "1y",
#             "5Y": "5y",
#             "MAX": "max",
#         }

#         range_param = request.query_params.get("range", "1Y").upper()
#         yf_range = range_map.get(range_param, "1y")

#         df = yf.download(f"{ticker}.NS", period=yf_range, interval="1d", progress=False, auto_adjust=False)

#         if df.empty:
#             return Response({"error": f"No data found for {ticker}"}, status=404)

#         # ✅ Handle MultiIndex safely
#         if isinstance(df.columns, pd.MultiIndex):
#             closes = df["Close"][f"{ticker}.NS"]
#         else:
#             closes = df["Close"]

#         closes = pd.to_numeric(closes, errors="coerce").dropna()
#         df = closes.reset_index()

#         # ✅ Rename columns explicitly
#         df.columns = ["Date", "Close"]
#         df["Date"] = df["Date"].dt.strftime("%Y-%m-%d")

#         history = [
#             {"date": d, "close": round(float(c), 4)}
#             for d, c in zip(df["Date"], df["Close"])
#         ]

#         return Response({
#             "ticker": ticker,
#             "range": range_param,
#             "history": history
#         })

class HistoricalView(APIView):
    def get(self, request, ticker):
        try:
            range_map = {
                "1M": "1mo",
                "3M": "3mo",
                "6M": "6mo",
                "1Y": "1y",
                "5Y": "5y",
                "MAX": "max",
            }
            range_param = request.query_params.get("range", "1Y").upper()
            yf_range = range_map.get(range_param, "1y")

            # Fetch stock data
            df = yf.download(f"{ticker}.NS", period=yf_range, interval="1d", progress=False, auto_adjust=False)

            if df.empty:
                return Response({"error": f"No data found for {ticker}"}, status=404)

            # Handle Close column 
            if isinstance(df.columns, pd.MultiIndex):
                try:
                    closes = df["Close"][f"{ticker}.NS"]
                except KeyError:
                    closes = df["Close"].iloc[:, 0]   # fallback to first available Close
            else:
                closes = df["Close"]

            closes = pd.to_numeric(closes, errors="coerce").dropna()
            if closes.empty:
                return Response({"error": f"No closing prices found for {ticker}"}, status=404)

            df = closes.reset_index()
            df.columns = ["Date", "Close"]
            df["Date"] = pd.to_datetime(df["Date"])

            history = [
                {"date": d.strftime("%Y-%m-%d"), "close": round(float(c), 4)}
                for d, c in zip(df["Date"], df["Close"])
            ]

            return Response({
                "ticker": ticker,
                "range": range_param,
                "history": history
            })

        except Exception as e:
            import traceback
            return Response({
                "error": str(e),
                "trace": traceback.format_exc()
            }, status=500)


# class PredictView(APIView):
#     def get(self, request, ticker):
#         days = int(request.query_params.get("days", "22"))
#         t = to_instrument(ticker)
#         try:
#             # Be explicit to silence the warning and keep columns stable.
#             df = yf.download(t, period="3y", interval="1d", progress=False, auto_adjust=False)

#             if df.empty:
#                 return Response({"error": f"No data found for {t}"}, status=404)

#             # Decide which price column to use
#             target_col = "Adj Close" if ("Adj Close" in df.columns) else "Close"

#             # Handle possible MultiIndex columns (common for NSE)
#             if isinstance(df.columns, pd.MultiIndex):
#                 closes = df[target_col][t]
#             else:
#                 closes = df[target_col]

#             closes = pd.to_numeric(closes, errors="coerce").dropna()
#             if closes.empty:
#                 return Response({"error": f"No closing prices found for {t}"}, status=404)

#             pred = predict_next_days(closes, days=days, n_lags=10)
#             hist_tail = closes.tail(90)

#             history = [
#                 {"date": d.strftime("%Y-%m-%d"), "close": round(float(c), 4)}
#                 for d, c in zip(hist_tail.index, hist_tail.values)
#             ]
#             forecast = [
#                 {"date": d.strftime("%Y-%m-%d"), "predicted": round(float(c), 4)}
#                 for d, c in zip(pred.index, pred.values)
#             ]

#             return Response({"ticker": t, "history": history, "forecast": forecast})
#         except Exception as e:
#             return Response({"error": str(e)}, status=500)

from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import LSTM, Dense
from sklearn.preprocessing import MinMaxScaler

# class PredictView(APIView):
#     def get(self, request, ticker):
#         import traceback
#         days = int(request.query_params.get("days", "22"))
#         t = to_instrument(ticker)
#         try:
#             # ✅ Explicitly set auto_adjust to silence warning
#             df = yf.download(t, period="3y", interval="1d", progress=False, auto_adjust=False)

#             if df.empty:
#                 return Response({"error": f"No data found for {t}"}, status=404)

#             # ✅ Decide which price column to use
#             target_col = "Adj Close" if ("Adj Close" in df.columns) else "Close"

#             # ✅ Handle MultiIndex columns (common in NSE data)
#             if isinstance(df.columns, pd.MultiIndex):
#                 closes = df[target_col][t]
#             else:
#                 closes = df[target_col]

#             # ✅ Ensure closes is a Series (not a DataFrame)
#             if isinstance(closes, pd.DataFrame):
#                 closes = closes.iloc[:, 0]

#             closes = pd.to_numeric(closes, errors="coerce").dropna()
#             if closes.empty:
#                 return Response({"error": f"No closing prices found for {t}"}, status=404)

#             # 🔮 Call your ML prediction function
#             pred = predict_next_days(closes, days=days, n_lags=10)
#             hist_tail = closes.tail(90)

#             history = [
#                 {"date": d.strftime("%Y-%m-%d"), "close": round(float(c), 4)}
#                 for d, c in zip(hist_tail.index, hist_tail.values)
#             ]
#             forecast = [
#                 {"date": d.strftime("%Y-%m-%d"), "predicted": round(float(c), 4)}
#                 for d, c in zip(pred.index, pred.values)
#             ]

#             return Response({"ticker": t, "history": history, "forecast": forecast})
#         except Exception as e:
#             print("❌ PredictView error:", e)
#             print(traceback.format_exc())  # ✅ Debug full traceback
#             return Response({"error": str(e)}, status=500)

class PredictView(APIView):
    def get(self, request, ticker):
        days = int(request.query_params.get("days", "22"))
        t = to_instrument(ticker)
        try:
            df = yf.download(t, period="3y", interval="1d", progress=False, auto_adjust=False)

            if df.empty:
                return Response({"error": f"No data found for {t}"}, status=404)

            # Decide which price column to use
            target_col = "Adj Close" if ("Adj Close" in df.columns) else "Close"

            # Handle possible MultiIndex columns (common for NSE)
            if isinstance(df.columns, pd.MultiIndex):
                closes = df[target_col][t]
            else:
                closes = df[target_col]

            closes = pd.to_numeric(closes, errors="coerce").dropna()
            if closes.empty:
                return Response({"error": f"No closing prices found for {t}"}, status=404)

            pred = predict_next_days(closes, days=days, n_lags=10)

            # Instead of last 90 days, use full history
            history = [
                {"date": d.strftime("%Y-%m-%d"), "close": round(float(c), 4)}
                for d, c in zip(closes.index, closes.values)
            ]

            forecast = [
                {"date": d.strftime("%Y-%m-%d"), "predicted": round(float(c), 4)}
                for d, c in zip(pred.index, pred.values)
            ]

            return Response({"ticker": t, "history": history, "forecast": forecast})

        except Exception as e:
            import traceback
            traceback.print_exc()
            return Response({"error": str(e)}, status=500)


from rest_framework.permissions import AllowAny

class StockSummaryView(APIView):
    permission_classes = [AllowAny]  # make it public (you can protect if you want)

    def get(self, request, ticker):
        try:
            t = to_instrument(ticker)
            stock = yf.Ticker(t)

            info = stock.info
            long_name = info.get("longName", ticker)
            sector = info.get("sector", "Unknown sector")
            industry = info.get("industry", "Unknown industry")
            market_cap = info.get("marketCap", 0)
            pe_ratio = info.get("trailingPE", None)
            price = info.get("currentPrice", None)

            # Create AI-style summary (about 100 words)
            summary = [
                f"**{ticker} Stock Overview**\n",
                f"->   {long_name} is a key company in the {sector} sector, operating within the {industry}.\n ",
                f"->   The stock is currently priced around {price} INR, with a market capitalization \n",
                f"->   of approximately {market_cap:,} INR.\n ",
                f"->   It maintains a price-to-earnings ratio of {pe_ratio}, which offers investors a sense of \n",
                f"->   how the market values its earnings potential.\n ",
                f"->   Over time, {long_name} has established itself as a significant player in its industry,\n ",
                f"->   attracting attention from both institutional and retail investors.\n ",
                f"->   Given its financial profile and sector positioning, {long_name} remains\n ",
                f"->   an important stock to watch for long-term investors seeking exposure in this area.\n"
            ]

            return Response({
                "ticker": ticker,
                "summary": summary
            })

        except Exception as e:
            return Response({"error": str(e)}, status=500)


class FilterIndianView(APIView):
    def get(self, request):
        try:
            min_p = float(request.query_params.get("min", "0"))
            max_p = float(request.query_params.get("max", "1e12"))
        except ValueError:
            return Response({"error": "min/max must be numbers"}, status=400)

        symbols = [to_instrument(s) for s in NIFTY50]
        tickers = yf.Tickers(" ".join(symbols))
        info = {}
        for symbol, tk in tickers.tickers.items():
            try:
                price = tk.fast_info["last_price"]
                if price is None:
                    raise ValueError("no fast price")
                info[symbol] = float(price)
            except Exception:
                try:
                    df = tk.history(period="5d", interval="1d")
                    if not df.empty:
                        info[symbol] = float(df["Close"].iloc[-1])
                except Exception:
                    continue

        rows = [{"ticker": s, "price": round(p, 2)}
                for s, p in info.items() if min_p <= p <= max_p]
        rows.sort(key=lambda x: x["price"])
        return Response({"count": len(rows), "results": rows})


from rest_framework import status

class PortfolioCompareView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        tickers = request.data.get("tickers", [])
        range_ = request.data.get("range", "6M")

        if not tickers or not isinstance(tickers, list):
            return Response({"error": "tickers must be a list"}, status=400)

        # 🔑 Map frontend ranges to yfinance period
        RANGE_MAP = {
            "1M": "1mo",
            "3M": "3mo",
            "6M": "6mo",
            "1Y": "1y",
            "5Y": "5y",
            "MAX": "max",
        }

        yf_period = RANGE_MAP.get(range_, "6mo")

        portfolio = {}

        try:
            for ticker in tickers:
                stock = yf.Ticker(f"{ticker}.NS")
                hist = stock.history(period=yf_period, interval="1d")

                if hist.empty:
                    portfolio[ticker] = {"error": "No data"}
                    continue

                hist = hist.reset_index()[["Date", "Close"]]
                hist.rename(columns={"Date": "date", "Close": "close"}, inplace=True)
                hist["date"] = hist["date"].dt.strftime("%Y-%m-%d")
                # hist["date"] = pd.to_datetime(hist["date"]).dt.strftime("%Y-%m-%d")
                hist["close"] = hist["close"].astype(float)

                portfolio[ticker] = hist.to_dict(orient="records")

            return Response({"portfolio": portfolio})

        except Exception as e:
            return Response({"error": str(e)}, status=500)

