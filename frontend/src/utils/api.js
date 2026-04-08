const API_BASE_URL = 'http://localhost:5001';

export async function getPrediction(asset, prices) {
  const response = await fetch(`${API_BASE_URL}/predict`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ asset, prices }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || 'Prediction request failed');
  }

  return data;
}
