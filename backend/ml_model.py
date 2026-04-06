import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
import pickle
import os

def generate_dummy_data(n_samples=500):
    np.random.seed(42)
    
    # Features mentioned in research: Attendance, Grades, Income, Disciplinary
    attendance = np.random.uniform(40, 100, n_samples)
    grades_avg = np.random.uniform(30, 95, n_samples)
    parent_income = np.random.uniform(5000, 50000, n_samples)
    disciplinary_incidents = np.random.randint(0, 5, n_samples)
    scholarship_delayed = np.random.choice([0, 1], n_samples, p=[0.7, 0.3])
    
    # Target: 1 = Dropout Risk, 0 = Safe
    # High risk if attendance < 60, grades < 50, low income, or incidents > 2
    risk = np.where(
        (attendance < 65) | 
        (grades_avg < 45) | 
        ((parent_income < 10000) & (scholarship_delayed == 1)) |
        (disciplinary_incidents > 2), 
        1, 0
    )
    
    df = pd.DataFrame({
        'attendance': attendance,
        'grades_avg': grades_avg,
        'parent_income': parent_income,
        'disciplinary_incidents': disciplinary_incidents,
        'scholarship_delayed': scholarship_delayed,
        'dropout_risk': risk
    })
    
    return df

def train_model():
    df = generate_dummy_data()
    
    X = df.drop('dropout_risk', axis=1)
    y = df['dropout_risk']
    
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    model = RandomForestClassifier(n_estimators=100, random_state=42)
    model.fit(X_train, y_train)
    
    accuracy = model.score(X_test, y_test)
    print(f"Model trained with accuracy: {accuracy:.2f}")
    
    # Save the model
    with open('model.pkl', 'wb') as f:
        pickle.dump(model, f)
        
    return model

if __name__ == "__main__":
    train_model()
