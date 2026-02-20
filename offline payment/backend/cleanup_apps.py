import shutil
import os

paths_to_delete = ['inventory', 'billing']

for path in paths_to_delete:
    if os.path.exists(path):
        try:
            shutil.rmtree(path)
            print(f"Deleted: {path}")
        except Exception as e:
            print(f"Error deleting {path}: {e}")
    else:
        print(f"Path does not exist: {path}")
