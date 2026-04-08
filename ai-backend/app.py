from flask import Flask, jsonify, request
from flask_cors import CORS

from model import TradingModel

app = Flask(__name__)
CORS(app)
model = TradingModel()
model.train()


@app.get('/health')
def health():
    return jsonify({'status': 'ok'})


@app.post('/predict')
def predict_trade():
    payload = request.get_json(silent=True) or {}
    asset = str(payload.get('asset', '')).strip()
    prices = payload.get('prices', [])

    if not asset:
        return jsonify({'error': 'Asset is required'}), 400

    if not isinstance(prices, list) or len(prices) < 2:
        return jsonify({'error': 'Provide at least two prices'}), 400

    try:
        prices_float = [float(value) for value in prices]
    except (TypeError, ValueError):
        return jsonify({'error': 'Prices must be numeric values'}), 400

    result = model.predict(prices_float)

    return jsonify(
        {
            'asset': asset,
            'currentPrice': prices_float[-1],
            'predictedPrice': result.predicted_price,
            'decision': result.decision,
        }
    )


if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5001, debug=True)
