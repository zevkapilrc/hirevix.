import json

with open("C:/Users/zevka/.gemini/antigravity-ide/brain/58a86eea-be26-43ec-8dc7-1dea379bd6df/.system_generated/tasks/task-1873.log", "r") as f:
    lines = f.readlines()

# Let's inspect the structure of response from FastAPI
import requests
import io

sample_resume = """
John Doe
Software Engineer
john.doe@example.com | (555) 123-4567 | San Francisco, CA

Experience:
Senior Software Engineer - Tech Solutions Inc (2021 - Present)
- Led development of microservices handling 10M daily requests, improving throughput by 35%.

Education:
B.S. in Computer Science - UC Berkeley (2015 - 2019)

Skills:
TypeScript, JavaScript, Python, React, Next.js, FastAPI, Node.js, Docker
"""

url = "http://localhost:8000/api/v1/resume/upload-and-analyze"
files = {
    "file": ("john_doe_resume.txt", io.BytesIO(sample_resume.encode("utf-8")), "text/plain")
}
data = {
    "resume_id": "res_test_check",
    "request_id": "req_test_check",
    "upload_session_id": "sess_test_check",
}

resp = requests.post(url, files=files, data=data, timeout=60)
rj = resp.json()
print("Top-level keys:", list(rj.keys()))
if "data" in rj:
    print("Data keys:", list(rj["data"].keys()))
    print("overallScore:", rj["data"].get("overallScore"))
    print("scores:", rj["data"].get("scores"))
    print("candidate:", rj["data"].get("candidate"))
