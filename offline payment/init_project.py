import os
import subprocess
import shutil
import sys
import time

# Absolute path found earlier
PYTHON_EXE = r"C:\Program Files\Python312\python.exe"
CWD = os.getcwd()
LOG_FILE = os.path.join(CWD, "init_internal_log.txt")

def log(msg):
    with open(LOG_FILE, "a") as f:
        f.write(msg + "\n")
    print(msg)

def run_command(cmd, name):
    log(f"[{name}] Running: {' '.join(cmd)}")
    try:
        # Use full path for python if it's a python command
        if cmd[0] == "python":
            cmd[0] = PYTHON_EXE
            
        res = subprocess.run(cmd, cwd=CWD, capture_output=True, text=True)
        if res.returncode != 0:
            log(f"[{name}] FAILED. Return code: {res.returncode}")
            log(f"[{name}] STDERR: {res.stderr}")
            log(f"[{name}] STDOUT: {res.stdout}")
            return False
        else:
            log(f"[{name}] SUCCESS")
            log(f"[{name}] STDOUT: {res.stdout}")
            return True
    except Exception as e:
        log(f"[{name}] EXCEPTION: {e}")
        return False

def main():
    try:
        # Clear log
        with open(LOG_FILE, "w") as f:
            f.write("Starting init_project.py\n")
        
        log(f"CWD: {CWD}")
        log(f"Python: {PYTHON_EXE}")

        # 1. Clean backend
        if os.path.exists("backend"):
            log("Removing existing backend...")
            try:
                shutil.rmtree("backend")
            except Exception as e:
                log(f"Failed to remove backend: {e}")
        
        # 2. Django Startproject
        cmd = [PYTHON_EXE, "-m", "django", "startproject", "backend"]
        if not run_command(cmd, "Django"):
            log("Django init failed. Exiting.")
            return

        # 3. Clean frontend
        if os.path.exists("frontend"):
            log("Removing existing frontend...")
            try:
                shutil.rmtree("frontend")
            except Exception as e:
                 log(f"Failed to remove frontend: {e}")

        # 4. Vite Frontend
        log("Running Vite init...")
        # Note: using 'npx.cmd' might be needed on windows if npx not in path directly as exe
        # But 'npx' usually works in shell. subprocess with shell=True is best for npx
        try:
            vite_cmd = "npx -y create-vite@latest frontend --template react"
            log(f"Executing shell command: {vite_cmd}")
            res = subprocess.run(vite_cmd, cwd=CWD, shell=True, capture_output=True, text=True)
            if res.returncode != 0:
                 log(f"[Vite] FAILED: {res.stderr}")
            else:
                 log(f"[Vite] SUCCESS: {res.stdout}")
        except Exception as e:
             log(f"[Vite] EXCEPTION: {e}")

        # 5. Create done marker
        with open("init_done.txt", "w") as f:
            f.write("DONE")
            
        log("Finished init_project.py")
        
    except Exception as e:
        # Last ditch log
        with open("crash.txt", "w") as f:
            f.write(str(e))

if __name__ == "__main__":
    main()
