import pandas as pd
import numpy as np
import random

# Configuration
NUM_HOSPITALS = 3
SAMPLES_PER_HOSPITAL = 100

def generate_patient_data(num_samples=100, hospital_id=None):
    """
    Generates synthetic patient data for medication adherence.
    """
    data = []
    for _ in range(num_samples):
        # Features
        age_group = random.choice([0, 1, 2, 3]) # 0: 0-18, 1: 19-40, 2: 41-60, 3: 60+
        num_meds = random.randint(1, 10)
        dosage_freq = random.randint(1, 4) # times per day
        refill_delay = random.choice([0, 0, 0, 1, 2, 5, 10]) # days delayed
        missed_doses = random.choice([0, 0, 1, 3, 5, 10]) # in last month
        side_effects = random.choice([0, 1]) # 1: Yes, 0: No
        follow_up_gap = random.randint(0, 180) # days since last visit
        
        # Target: 0 = Adherent, 1 = Non-Adherent (Failure)
        # Simple rule-based generation with noise
        score = (
            (refill_delay * 2) + 
            (missed_doses * 3) + 
            (side_effects * 5) + 
            (num_meds * 0.5)
        )
        # Threshold for failure
        failure = 1 if score > 15 else 0
        
        # Add random noise
        if random.random() < 0.1:
            failure = 1 - failure

        record = {
            'hospital_id': hospital_id,
            'age_group': age_group,
            'num_meds': num_meds,
            'dosage_freq': dosage_freq,
            'refill_delay': refill_delay,
            'missed_doses': missed_doses,
            'side_effects': side_effects,
            'follow_up_gap': follow_up_gap,
            'failure': failure
        }
        data.append(record)
    
    return pd.DataFrame(data)

def get_federated_datasets(num_hospitals=3, samples=100):
    datasets = {}
    for i in range(num_hospitals):
        h_id = f"Hospital_{chr(65+i)}" # Hospital_A, Hospital_B, ...
        datasets[h_id] = generate_patient_data(samples, h_id)
    return datasets

if __name__ == "__pydoc__":
    # Test generation
    datasets = get_federated_datasets()
    for h_id, df in datasets.items():
        print(f"--- {h_id} ---")
        print(df.head())
        print(df['failure'].value_counts())
