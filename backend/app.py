import os
import io
import numpy as np
from flask import Flask, request, jsonify
from flask_cors import CORS
from pymongo import MongoClient
from datetime import datetime
from PIL import Image
import tensorflow as tf

app = Flask(__name__)
CORS(app)

# ==========================================
# 1. YOUR CONFIGURATION (CHANGE THESE TWO)
# ==========================================
MONGO_URI = "mongodb+srv://admin:admin123@cluster0.ihd7lnu.mongodb.net/?appName=Cluster0"
MODEL_PATH = "models/plant_disease_model.keras" 
# ==========================================

# Initialize Database
try:
    client = MongoClient(MONGO_URI)
    db = client['leafbot_database']
    scans_collection = db['scans']
    print("Successfully connected to MongoDB")
except Exception as e:
    print(f"MongoDB Connection Error: {e}")

# Load Machine Learning Model
try:
    model = tf.keras.models.load_model(MODEL_PATH)
    print("Successfully loaded ML model")
except Exception as e:
    print(f"Model Loading Error: {e}")

# The 38 classes matching your React frontend database
CLASS_NAMES = [
    'Apple___Apple_scab', 'Apple___Black_rot', 'Apple___Cedar_apple_rust', 'Apple___healthy',
    'Blueberry___healthy', 'Cherry_(including_sour)___Powdery_mildew', 'Cherry_(including_sour)___healthy',
    'Corn_(maize)___Cercospora_leaf_spot Gray_leaf_spot', 'Corn_(maize)___Common_rust_', 
    'Corn_(maize)___Northern_Leaf_Blight', 'Corn_(maize)___healthy', 'Grape___Black_rot', 
    'Grape___Esca_(Black_Measles)', 'Grape___Leaf_blight_(Isariopsis_Leaf_Spot)', 'Grape___healthy',
    'Orange___Haunglongbing_(Citrus_greening)', 'Peach___Bacterial_spot', 'Peach___healthy',
    'Pepper,_bell___Bacterial_spot', 'Pepper,_bell___healthy', 'Potato___Early_blight', 
    'Potato___Late_blight', 'Potato___healthy', 'Raspberry___healthy', 'Soybean___healthy',
    'Squash___Powdery_mildew', 'Strawberry___Leaf_scorch', 'Strawberry___healthy',
    'Tomato___Bacterial_spot', 'Tomato___Early_blight', 'Tomato___Late_blight', 'Tomato___Leaf_Mold',
    'Tomato___Septoria_leaf_spot', 'Tomato___Spider_mites Two-spotted_spider_mite', 'Tomato___Target_Spot',
    'Tomato___Tomato_Yellow_Leaf_Curl_Virus', 'Tomato___Tomato_mosaic_virus', 'Tomato___healthy'
]

def prepare_image(image_bytes):
    """Converts the uploaded file into a format the AI can read."""
    img = Image.open(io.BytesIO(image_bytes))
    if img.mode != 'RGB':
        img = img.convert('RGB')
    
    # Resize to standard ML input size. Change 256 to 224 if your model expects 224x224.
    img = img.resize((224, 224)) 
    img_array = tf.keras.preprocessing.image.img_to_array(img)
    img_array = np.expand_dims(img_array, axis=0) # Add batch dimension
    
    # Optional scaling depending on how you trained your model
    # img_array = img_array / 255.0 
    
    return img_array

@app.route('/api/predict', methods=['POST'])
def predict():
    if 'file' not in request.files:
        return jsonify({"error": "No file part"}), 400
        
    file = request.files['file']
    if file.filename == '':
        return jsonify({"error": "No selected file"}), 400

    user_id = request.form.get('uid')

    try:
        # Read the image and run inference
        image_bytes = file.read()
        processed_image = prepare_image(image_bytes)
        
        predictions = model.predict(processed_image)
        predicted_class_index = np.argmax(predictions[0])
        confidence = float(np.max(predictions[0]))
        disease_label = CLASS_NAMES[predicted_class_index]

        # Save to MongoDB
        if user_id:
            scan_data = {
                "uid": user_id,
                "disease_label": disease_label,
                "confidence": confidence,
                "timestamp": datetime.utcnow()
            }
            scans_collection.insert_one(scan_data)
            print("Scan saved to database.")

        return jsonify({
            "disease_label": disease_label,
            "confidence": confidence
        }), 200

    except Exception as e:
        print(f"Prediction Error: {e}")
        return jsonify({"error": "Failed to process image"}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5000)