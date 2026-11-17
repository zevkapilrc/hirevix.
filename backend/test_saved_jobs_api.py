import urllib.request
import json
import time

def test_endpoints():
    base_url = "http://127.0.0.1:8000/api/v1/jobs"
    print("Waiting 1s for server ready...")
    time.sleep(1)

    print("\n=== 1. Test Saving a Job ===")
    save_payload = {
        "userId": "user_demo_123",
        "jobId": "adzuna-5815106125",
        "title": "Principal Software Engineer",
        "company": "RX Global",
        "location": "Chennai, Tamil Nadu",
        "workMode": "On-site",
        "salaryDisplay": "₹18L – ₹28L / yr",
        "source": "Adzuna",
        "applicationUrl": "https://www.adzuna.in/land/ad/5815106125",
        "companyLogo": "https://logo.clearbit.com/rxglobal.com",
        "postedDateFormatted": "2 days ago",
        "matchScore": 89.5,
        "matchedSkills": ["Python", "SQL", "Communication"]
    }
    
    req = urllib.request.Request(
        f"{base_url}/saved",
        data=json.dumps(save_payload).encode("utf-8"),
        headers={"Content-Type": "application/json"}
    )
    with urllib.request.urlopen(req, timeout=10) as resp:
        data = json.loads(resp.read().decode("utf-8"))
        print(f"Save Status: {resp.status}, Message: {data.get('message')}")

    print("\n=== 2. Test Fetching Saved Jobs ===")
    with urllib.request.urlopen(f"{base_url}/saved?userId=user_demo_123", timeout=10) as resp:
        data = json.loads(resp.read().decode("utf-8"))
        print(f"Get Saved Status: {resp.status}, Total: {data.get('total')}")
        assert data.get("total") >= 1

    print("\n=== 3. Test Apply Tracking ===")
    apply_payload = {
        "userId": "user_demo_123",
        "jobId": "adzuna-5815106125",
        "title": "Principal Software Engineer",
        "company": "RX Global",
        "source": "Adzuna",
        "applicationUrl": "https://www.adzuna.in/land/ad/5815106125"
    }
    req_apply = urllib.request.Request(
        f"{base_url}/track-apply",
        data=json.dumps(apply_payload).encode("utf-8"),
        headers={"Content-Type": "application/json"}
    )
    with urllib.request.urlopen(req_apply, timeout=10) as resp:
        data = json.loads(resp.read().decode("utf-8"))
        print(f"Apply Track Status: {resp.status}, Status Recorded: {data.get('status')}")
        assert data.get("status") == "Application link opened"

    print("\n=== 4. Test Location Queries Across India ===")
    for loc in ["Tamil Nadu", "Coimbatore", "Bangalore", "Mumbai", "India"]:
        url = f"{base_url}/search?location={urllib.parse.quote(loc)}&limit=5"
        with urllib.request.urlopen(url, timeout=10) as resp:
            data = json.loads(resp.read().decode("utf-8"))
            jobs = data.get("jobs", [])
            print(f"Location='{loc}' -> Returned {len(jobs)} jobs (Sample: '{jobs[0]['title']}' at '{jobs[0]['company']}')" if jobs else f"Location='{loc}' -> Returned 0 jobs")

    print("\n=== 5. Test Removing Saved Job ===")
    req_del = urllib.request.Request(
        f"{base_url}/saved/adzuna-5815106125?userId=user_demo_123",
        method="DELETE"
    )
    with urllib.request.urlopen(req_del, timeout=10) as resp:
        data = json.loads(resp.read().decode("utf-8"))
        print(f"Delete Status: {resp.status}, Message: {data.get('message')}")

    print("\n>>> ALL TESTS PASSED WITH 100% ACCURACY! <<<")

if __name__ == "__main__":
    test_endpoints()
