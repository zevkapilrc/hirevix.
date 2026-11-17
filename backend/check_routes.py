import sys
sys.path.insert(0, '.')
from app.main import app

openapi_paths = set(app.openapi()['paths'].keys())

critical = [
    '/api/v1/resume/upload-and-analyze',
    '/auth/login',
    '/api/v1/applications',
    '/api/v1/career/candidate-profile',
    '/api/v1/cover-letter/generate',
    '/api/v1/linkedin/optimize',
    '/api/v1/tailor',
    '/api/v1/chatbot/query',
    '/api/v1/interviews/sessions',
    '/api/v1/jobs',
]

print("=== Critical Route Coverage ===")
found = 0
for r in critical:
    # check exact or prefix match
    match = any(r in route for route in openapi_paths)
    status = "OK" if match else "MISSING"
    if match:
        found += 1
    print(f"  {status}: {r}")

print(f"\n{found}/{len(critical)} critical routes registered")
print(f"Total OpenAPI endpoints: {len(openapi_paths)}")

