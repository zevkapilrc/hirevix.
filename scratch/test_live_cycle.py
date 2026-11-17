import urllib.request
import json
from dotenv import load_dotenv

load_dotenv("backend/.env")
from backend.app.authentication import create_access_token

token = create_access_token("1")
headers = {"Content-Type": "application/json", "Authorization": f"Bearer {token}"}

# 1. Create session
req = urllib.request.Request(
    "http://127.0.0.1:8000/api/v1/interviews/sessions",
    data=json.dumps({"mode": "live_interview", "target_role": "AI Engineer"}).encode(),
    headers=headers,
)
with urllib.request.urlopen(req) as resp:
    sdata = json.loads(resp.read().decode())
    session_id = sdata["data"]["session_id"]
    print("1. Session Created:", session_id)

# 2. Live turn
turn_req = urllib.request.Request(
    f"http://127.0.0.1:8000/api/v1/interviews/sessions/{session_id}/live-turn",
    data=json.dumps({
        "candidate_answer": "In our production cluster, we introduced Redis caching and Celery task workers, which reduced p99 latency by 38% under 5000 QPS load.",
        "current_question": "How did you optimize your backend service?",
    }).encode(),
    headers=headers,
)
with urllib.request.urlopen(turn_req) as resp:
    tdata = json.loads(resp.read().decode())
    print("2. Turn Recorded:", tdata["turn_number"])
    print("   Follow-up:", tdata["follow_up"]["follow_up_question"])
    print("   Answer Score:", tdata["evaluation"]["overall_score"])

# 3. Complete session
comp_req = urllib.request.Request(
    f"http://127.0.0.1:8000/api/v1/interviews/sessions/{session_id}/complete",
    data=b"{}",
    headers=headers,
)
with urllib.request.urlopen(comp_req) as resp:
    cdata = json.loads(resp.read().decode())
    print("3. Complete Status:", cdata["status"])
    print("   Report Overall Score:", cdata["data"]["overall_score"])
    print("   Grade Label:", cdata["data"]["grade_label"])
    dims = cdata["data"]["dimension_breakdown"]
    print("   Dimensions Evaluated Count:", len(dims))
    for d in dims[:5]:
        print(f"     - {d['name']}: {d['score']}/100 ({d['status']})")
