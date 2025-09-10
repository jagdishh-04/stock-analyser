
NIFTY50 = [
    "RELIANCE", "TCS", "INFY", "HDFCBANK", "ICICIBANK","FINPIPE",
    "SBIN", "AXISBANK", "HINDUNILVR", "ITC", "BHARTIARTL",
    "KOTAKBANK", "LT", "ASIANPAINT", "BAJFINANCE", "MARUTI"
]

def to_instrument(symbol: str) -> str:
    """
    Convert input ticker symbol to proper Yahoo Finance symbol.
    For Indian equities, append '.NS' if not already present.
    Example:
      RELIANCE -> RELIANCE.NS
      TCS -> TCS.NS
      RELIANCE.NS -> RELIANCE.NS
    """
    s = symbol.strip().upper()
    if s.endswith(".NS"):
        return s
    return f"{s}.NS"
