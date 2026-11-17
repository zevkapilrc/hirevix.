import requests
import io

sample_resume = "This is a test resume content that has more than twenty characters for extraction testing."

url = "http://localhost:3000/api/resume/parse"
files = {
    "file": ("test.txt", io.BytesIO(sample_resume.encode("utf-8")), "text/plain")
}
data = {
    "resumeId": "res_123",
    "requestId": "req_123"
}

print("Testing Next.js /api/resume/parse...")
try:
    resp = requests.post(url, files=files, data=data, timeout=30)
    print("Next.js Parse Status:", resp.status_code)
    print("Next.js Parse Body:", resp.text[:400])
except Exception as e:
    print("Next.js Parse failed:", e)
