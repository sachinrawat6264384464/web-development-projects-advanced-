from sklearn.linear_model import LogisticRegression
import numpy as np
import pandas as pd
from .data_generator import get_federated_datasets
import random

class FLEngine:
    def __init__(self):
        self.global_model = LogisticRegression(max_iter=200)
        # Initialize global model with dummy data to set shape
        dummy_X = np.zeros((10, 7)) # 7 features
        dummy_y = np.array([0,1]*5)
        self.global_model.fit(dummy_X, dummy_y)
        
        # Feature columns
        self.features = [
            'age_group', 'num_meds', 'dosage_freq', 
            'refill_delay', 'missed_doses', 'side_effects', 'follow_up_gap'
        ]
        self.target = 'failure'

    def train_local(self, data):
        """
        Simulates training at a hospital node.
        Returns: model_weights (coef, intercept), metrics
        """
        X = data[self.features]
        y = data[self.target]
        
        # Local model (initialized from scratch or global weights could be seeded)
        # For FedAvg, usually we start with global weights. 
        # Here, scikit-learn doesn't easily support setting weights directly for training continuation 
        # (partial_fit is for SGD, but LogReg uses varied solvers).
        # We'll simulate "fine-tuning" by using warm_start=True if we were iterating, 
        # but for simple FedAvg demo, we can just train local models and average them.
        
        model = LogisticRegression(max_iter=200)
        # Ideally we would set coef_ init here, but sklearn makes it hard.
        # Simplification: Train on local data.
        model.fit(X, y)
        
        weights = {
            'coef': model.coef_,
            'intercept': model.intercept_
        }
        
        score = model.score(X, y)
        return weights, score

    def aggregate_weights(self, weights_list):
        """
        FedAvg: Average the weights from all hospitals.
        """
        avg_coef = np.mean([w['coef'] for w in weights_list], axis=0)
        avg_intercept = np.mean([w['intercept'] for w in weights_list], axis=0)
        
        # Update global model
        self.global_model.coef_ = avg_coef
        self.global_model.intercept_ = avg_intercept
        
        return {
            'coef': avg_coef,
            'intercept': avg_intercept
        }

    def predict(self, input_data):
        """
        Predict using the global model.
        input_data: dict of features
        """
        df = pd.DataFrame([input_data])
        # Ensure column order
        X = df[self.features]
        
        prob = self.global_model.predict_proba(X)[0][1]
        prediction = self.global_model.predict(X)[0]
        
        # Explainability (simple feature contribution)
        # contribution = value * weight
        contributions = {}
        for idx, feature in enumerate(self.features):
            val = X.iloc[0, idx]
            weight = self.global_model.coef_[0][idx]
            contributions[feature] = val * weight
            
        # Top reasons for risk (positive contributions)
        reasons = sorted(contributions.items(), key=lambda x: x[1], reverse=True)
        top_risks = [r[0] for r in reasons if r[1] > 0][:3]
        
        return {
            'risk_score': int(prob * 100),
            'failure_prob': round(prob, 4),
            'prediction': int(prediction),
            'reasons': top_risks
        }

    def run_simulation_round(self):
        """
        Runs one full round of FL simulation.
        1. Generate data
        2. Train local
        3. Aggregate
        """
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

# Singleton instance
fl_engine = FLEngine()
