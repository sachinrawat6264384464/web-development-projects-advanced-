import logging
import traceback

class ErrorLoggingMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        return self.get_response(request)

    def process_exception(self, request, exception):
        with open('django_errors.log', 'a') as f:
            f.write(f"\n--- Exception at {request.path} ---\n")
            f.write(traceback.format_exc())
            f.write("-" * 30 + "\n")
        return None
