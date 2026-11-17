import urllib.request
import json
import uuid
import sys
import os

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))
from tests.test_calibration_suite import SAMPLE_TWO_COLUMN_RESUME

boundary = "----WebKitFormBoundary" + uuid.uuid4().hex
crlf = "\r\n"

parts = [
    f"--{boundary}",
    'Content-Disposition: form-data; name="file"; filename="alex_wright.txt"',
    "Content-Type: text/plain",
    "",
    SAMPLE_TWO_COLUMN_RESUME,
    f"--{boundary}",
    'Content-Disposition: form-data; name="job_description"',
    "",
    "Looking for Staff Go Distributed Systems Engineer with Kubernetes, Kafka, and Redis expertise",
    f"--{boundary}--",
    "",
]

body = crlf.join(parts).encode("utf-8")
req = urllib.request.Request(
    "http://localhost:8000/api/v1/resume/upload-and-analyze",
    data=body,
    headers={"Content-Type": f"multipart/form-data; boundary={boundary}"},
)

try:
    with urllib.request.urlopen(req, timeout=30) as resp:
        result = json.loads(resp.read().decode("utf-8"))
        print("\n=== E2E FASTAPI UPLOAD-AND-ANALYZE RESULT ===")
        print("Status:", resp.status)
        data = result.get("data", {})
        print("ATS Score:", data.get("atsScore"))
        print("28 Checks Count:", len(data.get("checks28", [])))
        print("Parsability Confidence:", data.get("parsability_confidence"))
        print("Raw Text Length:", len(data.get("rawText", "")))
        print("Recruiter Verdict:", data.get("interpretation", {}).get("recruiter_verdict"))
        print("Plain Language Summary:", data.get("interpretation", {}).get("summary"))
        print("Top 3 Fixes Count:", len(data.get("interpretation", {}).get("top_3_fixes", [])))
        for i, fix in enumerate(data.get("interpretation", {}).get("top_3_fixes", [])):
            print(f"  Fix {i+1}: {fix.get('issue')} (Evidence: {fix.get('evidence_line')})")
        print("JD Match:", data.get("interpretation", {}).get("jd_match"))
        print("=============================================\n")
except Exception as e:
    print("API Error:", e)
