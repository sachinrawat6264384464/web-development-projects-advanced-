import os
import subprocess
import shutil

# Check npm path again or hardcode the one found
NPM_CMD = r"C:\Program Files\nodejs\npm.cmd" 
CWD = os.getcwd()

def main():
    print("Starting frontend init...")
    
    if os.path.exists("frontend"):
        print("Frontend folder exists, checking content...")
        if os.path.exists(os.path.join("frontend", "package.json")):
             print("package.json exists. Skipping creation.")
             return
        else:
             print("Empty frontend folder. Removing...")
             shutil.rmtree("frontend")

    # Create vite app
    cmd = [NPM_CMD, "create", "vite@latest", "frontend", "--", "--template", "react", "-y"]
    print(f"Running: {' '.join(cmd)}")
    
    try:
        subprocess.run(cmd, cwd=CWD, check=True, shell=True)
        print("Vite app created.")
    except subprocess.CalledProcessError as e:
        print(f"Error creating app: {e}")
        return

    # Install dependencies
    frontend_dir = os.path.join(CWD, "frontend")
    print("Installing dependencies...")
    try:
        subprocess.run([NPM_CMD, "install"], cwd=frontend_dir, check=True, shell=True)
        # Install axios, react-router-dom, lucide-react (icons), clsx, tailwind-merge (for utils)
        subprocess.run([NPM_CMD, "install", "axios", "react-router-dom", "lucide-react", "clsx", "tailwind-merge"], cwd=frontend_dir, check=True, shell=True)
        
        # Install Tailwind
        subprocess.run([NPM_CMD, "install", "-D", "tailwindcss", "postcss", "autoprefixer"], cwd=frontend_dir, check=True, shell=True)
        subprocess.run(["npx", "tailwindcss", "init", "-p"], cwd=frontend_dir, check=True, shell=True)
        
        print("Dependencies installed.")
    except subprocess.CalledProcessError as e:
        print(f"Error installing deps: {e}")

if __name__ == "__main__":
    main()
