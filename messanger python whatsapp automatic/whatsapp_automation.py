import pywhatkit as kit
import pandas as pd
import time
import os

from datetime import datetime

# Configuration
EXCEL_FILE = "Book1.xlsx"
MESSAGE = "Hello! This is an automated WhatsApp message sent from Python."
# Delay between messages (IMPORTANT: Keep it high to avoid WhatsApp ban)
DELAY_SECONDS = 15 

def send_whatsapp_messages():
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

    print(f"\n--- Starting WhatsApp Browser Automation for {len(numbers)} numbers ---")
    print("⚠️  IMPORTANT: Make sure you are logged into WhatsApp Web in your default browser.")
    print("⚠️  Do not touch your computer while the script is running.\n")
    
    time.sleep(5) # Initial wait to give user time to switch

    for i, number in enumerate(numbers):
        # Format number (ensure it has + and country code)
        clean_number = number.strip()
        if not clean_number.startswith("+"):
             clean_number = "+" + clean_number # Assumes country code is already there or add it manually
        
        print(f"[{i+1}/{len(numbers)}] Preparing message for {clean_number}...")
        
        try:
            # Using sendwhatmsg_instantly for faster processing
            # wait_time is time to wait for WhatsApp Web to load
            kit.sendwhatmsg_instantly(clean_number, MESSAGE, wait_time=10, tab_close=True, close_time=3)
            
            # Since kit.sendwhatmsg_instantly sometimes needs a 'Enter' press on some systems:
            time.sleep(2)
            # keyboard.press_and_release('enter') 
            
            print(f"✅ Processed {clean_number}")
        except Exception as e:
            print(f"❌ Error sending to {clean_number}: {e}")

        if i < len(numbers) - 1:
            print(f"Waiting {DELAY_SECONDS} seconds to prevent ban...")
            time.sleep(DELAY_SECONDS)

    print("\n--- WhatsApp Automation Complete ---")

if __name__ == "__main__":
    send_whatsapp_messages()
