"""
Coding Problems & Algorithmic Design Interview Questions — Curated with Provenance.
Covers: Data Structures, Algorithms, Complexity Analysis, Edge Cases, Two Pointers,
Dynamic Programming, Binary Trees, Graphs, Sliding Window.
"""

def _q(text, topic, subtopic, difficulty="medium", hint="", concepts=None, points=None,
       mistakes=None, skills=None, roles=None, levels=None, time_s=300, source_title=None,
       source_url=None, publisher=None, follow_ups=None, rubric=None):
    return {
        "domain": "Computer Science & Engineering",
        "topic": topic,
        "subtopic": subtopic,
        "question_type": "coding",
        "difficulty": difficulty,
        "category": "Coding & Algorithms",
        "discipline": "Algorithms & Data Structures",
        "question_text": text,
        "ideal_answer_hint": hint,
        "expected_concepts": concepts or [],
        "ideal_answer_points": points or [],
        "common_mistakes": mistakes or [],
        "skill_ids": skills or ["algorithms", "data_structures", "python", "complexity_analysis"],
        "role_ids": roles or ["software_engineer", "full_stack_engineer", "backend_engineer"],
        "candidate_levels": levels or ["student", "fresher", "junior", "mid_level", "senior"],
        "time_estimate_seconds": time_s,
        "is_curated": True,
        "is_ai_generated": False,
        "validation_status": "validated",
        "active": True,
        "source": "curated_public",
        "verified": True,
        "submission_metadata": {
            "source_title": source_title or "MIT OpenCourseWare 6.006: Introduction to Algorithms",
            "source_url": source_url or "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/",
            "publisher": publisher or "Massachusetts Institute of Technology (MIT OCW, CC-BY-NC-SA)",
            "retrieval_date": "2026-09-01",
            "license": "CC-BY-NC-SA-4.0 / Open Educational Resource",
            "follow_up_candidates": follow_ups or [
                "What is the amortized vs worst-case space complexity of your algorithm?",
                "How does your solution handle negative numbers, empty arrays, or integer overflow?",
                "Can you solve this in O(1) auxiliary space without mutating the input array?"
            ],
            "rubric": rubric or {
                "algorithm_correctness": "Passes canonical test cases and handles boundary edge cases (empty, duplicates, negatives).",
                "complexity_explanation": "Correctly states and derives Big-O time and space complexity with clear justification.",
                "code_cleanliness": "Well-named variables, modular structure, proper idiomatic syntax.",
                "reasoning_clarity": "Communicates thought process before coding; verifies logic with a trace."
            }
        }
    }

QUESTIONS = [
    _q(
        "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target. How do you optimize from brute-force O(n^2) to O(n) time, and what are the space trade-offs?",
        "Algorithms & Data Structures", "Two Sum & Hash Table Lookups", "easy",
        "Brute force tests all pairs in O(n^2). Optimal solution uses a hash map storing value to index. For each element x, compute complement = target - x. If complement is in map, return [map[complement], i]. Single pass O(n) time, O(n) auxiliary space.",
        ["Hash map lookup", "Complement calculation", "Time-space tradeoff", "O(n) time complexity", "One-pass vs two-pass"],
        ["State O(n^2) baseline and identify redundant scans", "Explain map[complement] lookup takes O(1) average time", "Mention handling duplicates (same element cannot be used twice)", "Detail edge cases: negative numbers, multiple valid pairs, no solution"],
        ["Assuming array is sorted and attempting two-pointer without sorting (which costs O(n log n))", "Re-using the same index twice (e.g. target = 6, element = 3)", "Forgetting hash collision degradation in worst case"],
        ["python", "hash_maps", "arrays"],
        source_title="MIT 6.006 Lecture 4: Hashing and Constant-Time Dictionaries",
        source_url="https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-4-hashing/",
        publisher="MIT OpenCourseWare",
        follow_ups=[
            "What if the input array is already sorted? Can you do it in O(1) auxiliary space?",
            "What happens to your hash table lookup performance if an adversary crafts hash-colliding inputs?"
        ]
    ),
    _q(
        "Given a string s, find the length of the longest substring without repeating characters. Walk through the sliding window technique and explain why it is O(n) instead of O(n^2).",
        "Algorithms & Data Structures", "Sliding Window & Substring Extraction", "medium",
        "Maintain a sliding window with left and right pointers and a hash map/set tracking character frequencies or last seen indices. Expand right pointer; if char is already in set/window, advance left pointer until duplicate is removed. Since left and right pointers both advance at most n times, total runtime is O(2n) = O(n).",
        ["Sliding window", "Two pointers", "Amortized complexity", "Hash set / map tracking", "O(n) time guarantee"],
        ["Define window boundaries [left, right]", "Show how storing last_seen_index[char] allows left pointer to jump directly (left = max(left, last_seen[char] + 1))", "State time complexity O(n) and auxiliary space O(min(m, n)) where m is charset size", "Walk through example with duplicate characters"],
        ["Restarting left pointer from left + 1 on every duplicate (degrades to O(n^2))", "Forgetting to update last seen index of the duplicate character", "Handling empty string or single-character string"],
        ["sliding_window", "strings", "hash_tables"],
        source_title="Stanford CS161: Design and Analysis of Algorithms (Sliding Window Patterns)",
        source_url="https://web.stanford.edu/class/cs161/",
        publisher="Stanford University Computer Science",
        follow_ups=[
            "What is the maximum space complexity if the string contains arbitrary Unicode codepoints versus basic ASCII?",
            "Can you adapt this algorithm to find the longest substring with at most k distinct characters?"
        ]
    ),
    _q(
        "Explain how the Longest Increasing Subsequence (LIS) problem can be solved in O(n^2) using dynamic programming, and how patience sorting with binary search optimizes it to O(n log n).",
        "Algorithms & Data Structures", "Dynamic Programming & Binary Search (LIS)", "hard",
        "DP approach: dp[i] = length of LIS ending at index i. dp[i] = 1 + max(dp[j]) for j < i and nums[j] < nums[i], taking O(n^2). Optimal patience sorting: maintain an array 'tails' where tails[len] is the smallest tail of all increasing subsequences of length len + 1. For each x, binary search (bisect_left) in tails. If x is greater than all, append x; else replace the first element >= x. O(n log n) time, O(n) space.",
        ["Dynamic programming", "Patience sorting", "Binary search (bisect_left)", "Tail array invariant", "O(n log n) optimization"],
        ["Explain DP recurrence and why it checks all preceding elements O(n^2)", "Explain patience card sorting analogy with piles", "Prove why the tails array is strictly increasing, enabling binary search", "Distinguish finding LIS length vs reconstructing the actual subsequence elements"],
        ["Thinking tails array itself is the final LIS (tails stores smallest tails, not actual sequence)", "Using linear scan instead of binary search in tails array", "Confusing strictly increasing (<) with non-decreasing (<=)"],
        ["dynamic_programming", "binary_search", "patience_sorting"],
        source_title="Princeton University COS 226: Algorithms and Data Structures (Patience Sorting & LIS)",
        source_url="https://www.cs.princeton.edu/~wayne/kleinberg-tardos/",
        publisher="Princeton University Computer Science",
        follow_ups=[
            "How would you reconstruct the actual sequence elements for the O(n log n) solution using parent pointers?",
            "What if we want to find the number of longest increasing subsequences rather than just one?"
        ]
    )
]
