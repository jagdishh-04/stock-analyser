
import numpy as np
import pandas as pd
from sklearn.linear_model import Ridge

def make_lag_features(series: pd.Series, n_lags: int = 10):
    df = pd.DataFrame({"y": series})
    for i in range(1, n_lags + 1):
        df[f"lag_{i}"] = df["y"].shift(i)
    df = df.dropna()
    X = df[[f"lag_{i}" for i in range(1, n_lags + 1)]].values
    y = df["y"].values
    return X, y

def predict_next_days(series: pd.Series, days: int = 22, n_lags: int = 10):
    series = series.dropna().copy()
    X, y = make_lag_features(series, n_lags=n_lags)
    if len(y) < 20:
        raise ValueError("Not enough data for prediction")

    model = Ridge(alpha=1.0)
    model.fit(X, y)

    history = series.values.tolist()
    preds = []
    for _ in range(days):
        if len(history) < n_lags:
            break
        last_lags = history[-n_lags:][::-1]
        X_next = np.array(last_lags).reshape(1, -1)
        y_hat = float(model.predict(X_next)[0])
        preds.append(y_hat)
        history.append(y_hat)

    last_date = series.index[-1]
    future_index = pd.bdate_range(last_date + pd.Timedelta(days=1), periods=len(preds))
    return pd.Series(preds, index=future_index, name="predicted")
