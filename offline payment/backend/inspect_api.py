import os

def inspect(filename):
    print(f"Inspecting {filename}:")
    if os.path.exists(filename):
        with open(filename, 'r') as f:
            content = f.read()
            print(repr(content))
    else:
        print("File not found")

inspect('../frontend/src/services/api.js')
