import requests
import io

# Create a sample resume text file
sample_resume = """
John Doe
Software Engineer
john.doe@example.com | (555) 123-4567 | San Francisco, CA | linkedin.com/in/johndoe | github.com/johndoe

Summary:
Full-stack software engineer with 5 years of experience building scalable web applications using TypeScript, React, Node.js, and Python.

Experience:
Senior Software Engineer - Tech Solutions Inc (2021 - Present)
- Led development of microservices handling 10M daily requests, improving throughput by 35%.
- Migrated monolith to Next.js and FastAPI, decreasing latency by 45%.
- Mentored 6 junior engineers and enforced code quality and testing standards.

Software Engineer - Startup Labs (2019 - 2021)
- Developed responsive web interfaces using React, Redux, and Tailwind CSS.
- Built RESTful APIs using Python and Flask, integrating with PostgreSQL.
- Reduced build times by 40% by optimizing CI/CD GitHub Actions pipelines.

Education:
B.S. in Computer Science - University of California, Berkeley (2015 - 2019)

Skills:
Languages: TypeScript, JavaScript, Python, SQL, HTML, CSS
Frameworks: React, Next.js, FastAPI, Node.js, Express, TailwindCSS
Tools: Docker, Kubernetes, AWS, Git, CI/CD, PostgreSQL, Redis
"""

url = "http://localhost:8000/api/v1/resume/upload-and-analyze"
files = {
    "file": ("john_doe_resume.txt", io.BytesIO(sample_resume.encode("utf-8")), "text/plain")
}
data = {
    "resume_id": "res_test_123",
    "request_id": "req_test_123",
    "upload_session_id": "sess_test_123",
}

print("Sending request to FastAPI backend...")
try:
    resp = requests.post(url, files=files, data=data, timeout=60)
    print("Status code:", resp.status_code)
    print("Response preview:", resp.text[:500])
except Exception as e:
    print("Request failed:", e)
