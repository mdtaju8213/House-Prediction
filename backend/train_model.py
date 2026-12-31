import numpy as np
from sklearn.linear_model import LinearRegression
import joblib

# Training data
X = np.array([
    [500],
    [700],
    [1000],
    [1200],
    [1500],
    [1800],
    [2000]
])

y = np.array([
    25,
    35,
    50,
    60,
    75,
    90,
    100
])

# Create model
model = LinearRegression()

# Train model
model.fit(X, y)

# Save trained model
joblib.dump(model, "house_model.pkl")

print("Model trained and saved successfully!")