def inspect(filename):
    print(f"Inspecting {filename}:")
    with open(filename, 'r') as f:
        content = f.read()
        print(repr(content))

inspect('backend/urls.py')
inspect('core/urls.py')
