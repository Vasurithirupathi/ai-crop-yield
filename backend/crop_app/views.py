import os
import pickle
from rest_framework.decorators import api_view
from rest_framework.response import Response

# ✅ SAFE MODEL PATH
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
model_path = os.path.join(BASE_DIR, 'crop_app', 'model', 'model.pkl')

model = pickle.load(open(model_path, "rb"))

# ✅ SUGGESTION FUNCTION
def suggestion(val):
    if val < 300:
        return "⚠️ Low yield - Improve fertilizer & soil"
    elif val < 450:
        return "✅ Moderate yield - Maintain conditions"
    else:
        return "🌟 High yield - Optimal farming!"

# ✅ 🔥 OPTIMIZATION FUNCTION (UPGRADED)
def optimize(data, pred):
    tips = []

    if data['rainfall'] < 150:
        tips.append("💧 Increase irrigation (low rainfall)")
    elif data['rainfall'] > 300:
        tips.append("⚠️ Reduce water supply (too much rainfall)")

    if data['temperature'] > 35:
        tips.append("🌡️ Use heat-resistant crops")

    if data['fertilizer'] < 15:
        tips.append("🌱 Add more fertilizer")

    if data['soil'] < 3:
        tips.append("🧪 Improve soil quality using compost")

    # 🔥 pH LOGIC (NEW)
    if data['ph'] < 5.5:
        tips.append("⚗️ Soil too acidic — add lime")
    elif data['ph'] > 7.5:
        tips.append("⚗️ Soil too alkaline — add organic matter")
    else:
        tips.append("✅ pH level is optimal")

    if pred > 450:
        tips.append("🌟 Maintain current conditions (already optimal)")

    # 🔥 ALWAYS RETURN MULTIPLE TIPS (MAIN FIX)
    if len(tips) < 3:
        tips.extend([
            "🌱 Use balanced fertilizer",
            "💧 Maintain proper irrigation",
            "🌦 Monitor weather regularly"
        ])

    return tips


# ✅ API
@api_view(['POST'])
def predict(request):
    try:
        data = request.data

        rainfall = float(data.get('rainfall', 0))
        temperature = float(data.get('temperature', 0))
        fertilizer = float(data.get('fertilizer', 0))
        soil = float(data.get('soil', 0))
        ph = float(data.get('ph', 7))   # 🔥 DEFAULT pH SAFE

        # 🔥 MODEL PREDICTION (pH NOT USED IN MODEL)
        pred = model.predict([[rainfall, temperature, fertilizer, soil]])[0]

        tips = optimize({
            "rainfall": rainfall,
            "temperature": temperature,
            "fertilizer": fertilizer,
            "soil": soil,
            "ph": ph
        }, pred)

        return Response({
            "prediction": round(pred, 2),
            "suggestion": suggestion(pred),
            "optimization": tips
        })

    except Exception as e:
        return Response({
            "error": str(e),
            "prediction": 0,
            "suggestion": "Error occurred",
            "optimization": ["⚠️ Try again with valid inputs"]
        })