import pandas as pd
import requests
import time
import os
from dotenv import load_dotenv

load_dotenv()

# Configuration
API_KEY = os.getenv("FAST2SMS_API_KEY", "b4jzmdMi8XEZlLUfqtv3OuhxIScwH9TPD0rgFQYeKn6Rk1C2NsTNFmBl54UrA91iG786yV2ZgWJCDfYQ")
MESSAGE = os.getenv("SMS_MESSAGE", "Hello! This is an automatic SMS sent using Python.")
EXCEL_FILE = "Book1.xlsx"

def send_bulk_sms():
    if not os.path.exists(EXCEL_FILE):
        print(f"❌ Error: {EXCEL_FILE} not found!")
        return

    try:
        df = pd.read_excel(EXCEL_FILE)
        if "Phone" not in df.columns:
            print("❌ Error: Excel must have a 'Phone' column!")
            return
        
        numbers = df["Phone"].dropna().astype(str).tolist()
    except Exception as e:
        print(f"❌ Error reading Excel: {e}")
        return

    print(f"\n--- Starting Bulk SMS (Fast2SMS) for {len(numbers)} numbers ---\n")

    for i, number in enumerate(numbers):
        print(f"[{i+1}/{len(numbers)}] Sending to {number}...")
        
        url = "https://www.fast2sms.com/dev/bulkV2"
        payload = {
            "route": "q",
            "message": MESSAGE,
            "language": "english",
            "numbers": number
        }
        headers = {
            "authorization": API_KEY,
            "Content-Type": "application/json"
        }

        try:
            response = requests.post(url, json=payload, headers=headers)
            res_data = response.json()
            
            if response.status_code == 200 and res_data.get("return"):
                print(f"✅ SMS Request Accepted | ID: {res_data.get('request_id')}")
            else:
                print(f"❌ API Error: {res_data.get('message', 'Unknown Error')}")
        except Exception as e:
            print(f"❌ Script Error for {number}: {e}")

        time.sleep(1.5) # Safe delay

    print("\n--- SMS Task Complete ---")

if __name__ == "__main__":
    send_bulk_sms()
