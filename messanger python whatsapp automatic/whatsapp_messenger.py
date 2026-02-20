import pandas as pd
import requests
import time

API_KEY = "b4jzmdMi8XEZlLUfqtv3OuhxIScwH9TPD0rgFQYeKn6Rk1C2NsTNFmBl54UrA91iG786yV2ZgWJCDfYQ"

MESSAGE = "Hello! This is an automatic SMS sent using Python."

# Read Excel
df = pd.read_excel("Book1.xlsx")

for index, row in df.iterrows():
    number = str(row["Phone"])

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
            print(f"✅ SMS request accepted for {number} | Request ID: {res_data.get('request_id')}")
        else:
            print(f"❌ API Error for {number}: {res_data.get('message', 'Unknown Error')}")
            print(f"Full Response: {res_data}")
            
        time.sleep(1)   # delay (safe)

    except Exception as e:
        print(f"❌ Script Error for {number} → {e}")
