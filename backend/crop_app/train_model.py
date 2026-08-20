import pandas as pd
from sklearn.ensemble import RandomForestRegressor
import pickle
import os

data = {
    "rainfall": [100, 200, 150, 300, 250, 180, 220],
    "temperature": [25, 30, 28, 35, 32, 27, 29],
    "fertilizer": [10, 20, 15, 25, 22, 18, 19],
    "soil": [3, 4, 3, 5, 4, 3, 4],
    "yield": [200, 400, 300, 520, 460, 330, 410]
}

df = pd.DataFrame(data)

X = df[["rainfall", "temperature", "fertilizer", "soil"]]
y = df["yield"]

model = RandomForestRegressor()
model.fit(X, y)

os.makedirs("crop_app/model", exist_ok=True)

with open("crop_app/model/model.pkl", "wb") as f:
    pickle.dump(model, f)

print("✅ Model trained")