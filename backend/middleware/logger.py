import time
from fastapi import Request

async def log_requests_middleware(request: Request, call_next):
    start_time = time.time()
    response = await call_next(request)
    process_time = round((time.time() - start_time) * 1000, 2)
    response.headers["X-Process-Time"] = f"{process_time}ms"
    print(f"[{request.method}] {request.url.path} - {response.status_code} ({process_time}ms)")
    return response