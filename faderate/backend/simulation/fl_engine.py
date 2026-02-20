from sklearn.linear_model import LogisticRegression
import numpy as np
import pandas as pd
from .data_generator import get_federated_datasets
import random

class FLEngine:
    def __init__(self):
        self.global_model = LogisticRegression(max_iter=200)
        dummy_X = np.zeros((10, 7)) 
        dummy_y = np.array([0,1]*5)
        self.global_model.fit(dummy_X, dummy_y)
        
        self.features = [
            'age_group', 'num_meds', 'dosage_freq', 
            'refill_delay', 'missed_doses', 'side_effects', 'follow_up_gap'
        ]
        self.target = 'failure'

    def train_local(self, data):
        X = data[self.features]
        y = data[self.target]
        
        model = LogisticRegression(max_iter=200)
        model.fit(X, y)
        
        weights = {
            'coef': model.coef_,
            'intercept': model.intercept_
        }
        score = model.score(X, y)
        return weights, score

    def aggregate_weights(self, weights_list):
        avg_coef = np.mean([w['coef'] for w in weights_list], axis=0)
        avg_intercept = np.mean([w['intercept'] for w in weights_list], axis=0)
        
        self.global_model.coef_ = avg_coef
        self.global_model.intercept_ = avg_intercept
        
        return {
            'coef': avg_coef,
            'intercept': avg_intercept
        }

    def predict(self, input_data):
        df = pd.DataFrame([input_data])
        X = df[self.features] # Ensure order
        
        # Check if model handles the input size (it should if initialized)
        try:
            prob = self.global_model.predict_proba(X)[0][1]
            prediction = self.global_model.predict(X)[0]
        except Exception as e:
            # Fallback if model not ready or shape mismatch
            return {'error': str(e)}
        
        # Explainability
        contributions = {}
        if hasattr(self.global_model, 'coef_'):
            for idx, feature in enumerate(self.features):
                val = X.iloc[0, idx]
                weight = self.global_model.coef_[0][idx]
                contributions[feature] = val * weight
            
        reasons = sorted(contributions.items(), key=lambda x: x[1], reverse=True)
        top_risks = [r[0] for r in reasons if r[1] > 0][:3]
        
        return {
            'risk_score': int(prob * 100),
            'failure_prob': round(prob, 4),
            'prediction': int(prediction),
            'reasons': top_risks
        }

    def run_simulation_round(self):
        datasets = get_federated_datasets()
        hospital_weights = []
        hospital_metrics = {}
        
        for h_id, df in datasets.items():
            weights, acc = self.train_local(df)
            hospital_weights.append(weights)
            hospital_metrics[h_id] = acc
            
        global_weights = self.aggregate_weights(hospital_weights)
        
        return {
            'hospital_metrics': hospital_metrics,
            'global_weights_summary': 'Updated',
            'status': 'Round Complete'
        }

fl_engine = FLEngine()
