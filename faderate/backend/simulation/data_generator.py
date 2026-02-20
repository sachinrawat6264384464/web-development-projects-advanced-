import pandas as pd
import numpy as np
import random

# Configuration
NUM_HOSPITALS = 3
SAMPLES_PER_HOSPITAL = 100

def generate_patient_data(num_samples=100, hospital_id=None):
    data = []
    for _ in range(num_samples):
        age_group = random.choice([0, 1, 2, 3]) 
        num_meds = random.randint(1, 10)
        dosage_freq = random.randint(1, 4)
        refill_delay = random.choice([0, 0, 0, 1, 2, 5, 10]) 
        missed_doses = random.choice([0, 0, 1, 3, 5, 10]) 
        side_effects = random.choice([0, 1]) 
        follow_up_gap = random.randint(0, 180) 
        
        score = (
            (refill_delay * 2) + 
            (missed_doses * 3) + 
            (side_effects * 5) + 
            (num_meds * 0.5)
        )
        failure = 1 if score > 15 else 0
        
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
        h_id = f"Hospital_{chr(65+i)}" 
        datasets[h_id] = generate_patient_data(samples, h_id)
    return datasets
