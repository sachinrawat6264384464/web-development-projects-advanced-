import sys
import os
import subprocess

print("Starting debug script")
try:
    with open("debug_out.txt", "w") as f:
        f.write("Hello from python\n")
        f.write(f"Executable: {sys.executable}\n")
        f.write(f"CWD: {os.getcwd()}\n")
        
        # Test pip call
        try:
            res = subprocess.run([sys.executable, "-m", "pip", "--version"], capture_output=True, text=True)
            f.write(f"\nPip version: {res.stdout}\n")
        except Exception as e:
            f.write(f"\nPip failed: {e}\n")

    print("Finished debug script")
except Exception as e:
    print(f"Error: {e}")
