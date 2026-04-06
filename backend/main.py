from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
import pickle
import pandas as pd
import numpy as np
import os

app = FastAPI(title="Leap Drop-out Prediction & Auth API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mock In-Memory Database for Users
users_db = {}

# Load ML Model
model_path = os.path.join(os.path.dirname(__file__), 'model.pkl')
model = None
if os.path.exists(model_path):
    with open(model_path, 'rb') as f:
        model = pickle.load(f)

# --- AUTHENTICATION ENDPOINTS ---
class UserAuth(BaseModel):
    email: str
    password: str

@app.post("/api/auth/signup")
def signup(user: UserAuth):
    if user.email in users_db:
        raise HTTPException(status_code=400, detail="Account already exists. Please login.")
    users_db[user.email] = user.password
    return {"message": "Account created successfully!", "user": user.email}

@app.post("/api/auth/login")
def login(user: UserAuth):
    if user.email not in users_db or users_db[user.email] != user.password:
        raise HTTPException(status_code=401, detail="Invalid email or password.")
    return {"message": "Login successful", "user": user.email, "token": "mock-jwt-token"}


# --- ML AND PREDICTION ENDPOINTS ---
class StudentData(BaseModel):
    student_id: str
    attendance: float
    grades_avg: float
    parent_income: float
    disciplinary_incidents: int
    scholarship_delayed: int

def score_student(data: dict):
    if not model:
        return {"error": "Model missing"}
    features = {
        'attendance': data['attendance'],
        'grades_avg': data['grades_avg'],
        'parent_income': data['parent_income'],
        'disciplinary_incidents': data['disciplinary_incidents'],
        'scholarship_delayed': data['scholarship_delayed']
    }
    df = pd.DataFrame([features])
    pred = model.predict(df)[0]
    prob = model.predict_proba(df)[0][1] * 100
    
    reasons = []
    if data['attendance'] < 65: reasons.append(f"Low attendance ({round(data['attendance'])}%)")
    if data['grades_avg'] < 45: reasons.append(f"Grades dropping ({round(data['grades_avg'])}%)")
    if data['parent_income'] < 10000: reasons.append("Low family income")
    if data['disciplinary_incidents'] > 2: reasons.append("High disclipinary incidents")
        
    return {
        "is_at_risk": bool(pred == 1),
        "risk_score_percentage": round(prob, 2),
        "explanation": "Risk due to " + ", ".join(reasons) if reasons else "Safe trajectory."
    }

@app.post("/api/predict")
def predict_dropout(data: StudentData):
    return score_student(data.dict())

@app.get("/api/students/bulk")
def get_bulk_students(n: int = 150):
    # Generates requested number of realistic student records with ML scoring to prove large dataset usability.
    np.random.seed(42)
    students = []
    for i in range(1, n + 1):
        record = {
            'student_id': f"RJS-{np.random.randint(1000, 9999)}-{i:03d}",
            'name': f"Student {100+i}",
            'attendance': float(np.random.uniform(45, 98)),
            'grades_avg': float(np.random.uniform(35, 90)),
            'parent_income': float(np.random.uniform(5000, 30000)),
            'disciplinary_incidents': int(np.random.randint(0, 4)),
            'scholarship_delayed': int(np.random.choice([0, 1], p=[0.8, 0.2]))
        }
        
        analysis = score_student(record) if model else {}
        record.update(analysis)
        students.append(record)
        
    return {"count": len(students), "data": students}
