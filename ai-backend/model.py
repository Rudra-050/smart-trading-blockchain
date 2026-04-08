from dataclasses import dataclass
from typing import List

import numpy as np
from sklearn.linear_model import LinearRegression


@dataclass
class PredictionResult:
    predicted_price: float
    decision: str


class TradingModel:
    def __init__(self) -> None:
        self.model = LinearRegression()
        self._trained = False

    def train(self) -> None:
        # Synthetic trend data for prototype use.
        x = np.array([[1], [2], [3], [4], [5], [6], [7], [8], [9], [10]], dtype=float)
        y = np.array([100, 104, 108, 112, 116, 119, 123, 127, 131, 136], dtype=float)
        self.model.fit(x, y)
        self._trained = True

    def predict(self, recent_prices: List[float]) -> PredictionResult:
        if not self._trained:
            self.train()

        if len(recent_prices) < 2:
            raise ValueError("Provide at least two recent prices")

        current_price = float(recent_prices[-1])

        # Fit local trend from input to estimate next time-step price.
        steps = np.arange(1, len(recent_prices) + 1, dtype=float).reshape(-1, 1)
        local_model = LinearRegression()
        local_model.fit(steps, np.array(recent_prices, dtype=float))
        next_step = np.array([[len(recent_prices) + 1]], dtype=float)
        predicted = float(local_model.predict(next_step)[0])

        change_ratio = (predicted - current_price) / current_price if current_price > 0 else 0

        if change_ratio >= 0.01:
            decision = "BUY"
        elif change_ratio <= -0.01:
            decision = "SELL"
        else:
            decision = "HOLD"

        return PredictionResult(predicted_price=round(predicted, 4), decision=decision)
