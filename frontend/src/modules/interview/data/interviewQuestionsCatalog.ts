import { InterviewQuestion } from "../types";

export const INTERVIEW_QUESTIONS_CATALOG: InterviewQuestion[] = [
  {
    id: "q-two-sum",
    title: "Two Sum",
    category: "Coding",
    topic: "Arrays & Hash Tables",
    difficulty: "Easy",
    estimatedMinutes: 15,
    companyTags: ["Google", "Amazon", "Meta", "Apple", "Microsoft"],
    roleTags: ["Software Engineer", "Full Stack", "AI Engineer", "Backend Engineer"],
    whyAsked: "Tests foundational understanding of time-space tradeoffs: moving from an O(n^2) brute force loop to an O(n) hash table lookup.",
    expectedSkills: ["Hash Tables", "Array Indexing", "Complement Arithmetic"],
    hints: [
      "Instead of checking every pair with nested loops, think about what value would sum to the target with the current number.",
      "Can you check if that complement has already been seen in O(1) time?",
      "Store numbers you have visited in a hash map mapping value -> index.",
    ],
    approach: "Iterate through the array once. For each element `num`, compute `diff = target - num`. If `diff` exists in the hash map, return `[map[diff], current_index]`. Otherwise, record `map[num] = current_index`.",
    timeComplexity: "O(n) single pass",
    spaceComplexity: "O(n) auxiliary hash table",
    codeSnippet: `def two_sum(nums: list[int], target: int) -> list[int]:
    lookup = {}
    for i, num in enumerate(nums):
        diff = target - num
        if diff in lookup:
            return [lookup[diff], i]
        lookup[num] = i
    return []`,
    isSolved: true,
  },
  {
    id: "q-valid-parentheses",
    title: "Valid Parentheses",
    category: "Coding",
    topic: "Stack",
    difficulty: "Easy",
    estimatedMinutes: 15,
    companyTags: ["Meta", "Amazon", "Google", "Bloomberg"],
    roleTags: ["Software Engineer", "Frontend Engineer", "Full Stack"],
    whyAsked: "Validates mastery of LIFO (Last-In, First-Out) stack semantics for parsing nested symmetric delimiters.",
    expectedSkills: ["Stack Operations", "Delimiter Pairing", "Edge Case Handling"],
    hints: [
      "Delimiters must close in the reverse order of opening.",
      "Push opening brackets onto a stack. When a closing bracket is encountered, verify if it matches the top of the stack.",
    ],
    approach: "Use a map of closing bracket to opening bracket `mapping = {')': '(', '}': '{', ']': '['}`. Loop characters: if closing bracket, pop stack and check match; if opening bracket, push. Return `len(stack) == 0` at the end.",
    timeComplexity: "O(n) linear scan",
    spaceComplexity: "O(n) stack memory",
    codeSnippet: `def is_valid(s: str) -> bool:
    stack = []
    mapping = {")": "(", "}": "{", "]": "["}
    for char in s:
        if char in mapping:
            top = stack.pop() if stack else '#'
            if mapping[char] != top:
                return False
        else:
            stack.append(char)
    return not stack`,
    isSolved: true,
  },
  {
    id: "q-lru-cache",
    title: "Design LRU Cache",
    category: "Coding",
    topic: "Design & Hash Tables",
    difficulty: "Medium",
    estimatedMinutes: 30,
    companyTags: ["Amazon", "Google", "Microsoft", "Stripe"],
    roleTags: ["Software Engineer", "Backend Engineer", "System Architect"],
    whyAsked: "Tests combined data structure composition. Demands O(1) key lookup and O(1) eviction ordering simultaneously.",
    expectedSkills: ["Doubly Linked List", "Hash Map", "O(1) In-Place Mutation", "Concurrency Awareness"],
    hints: [
      "A hash map gives O(1) lookup, but has no inherent order of access.",
      "An array or singly linked list can order elements, but removal from the middle is O(n).",
      "A Doubly Linked List with pointers to head and tail enables O(1) removal and insertion when combined with hash map node references.",
    ],
    approach: "Maintain a Doubly Linked List of `(key, value)` nodes with dummy `head` and `tail`. Maintain `hash_map = {key: node}`. On `get`, move node to head. On `put`, if key exists update and move to head; if new and capacity exceeded, evict tail.prev and insert at head.",
    timeComplexity: "O(1) for both get and put operations",
    spaceComplexity: "O(capacity) space",
    codeSnippet: `class Node:
    def __init__(self, key=0, val=0):
        self.key, self.val = key, val
        self.prev = self.next = None

class LRUCache:
    def __init__(self, capacity: int):
        self.cap = capacity
        self.cache = {}
        self.head, self.tail = Node(), Node()
        self.head.next, self.tail.prev = self.tail, self.head

    def _remove(self, node):
        node.prev.next = node.next
        node.next.prev = node.prev

    def _insert(self, node):
        node.next = self.head.next
        node.prev = self.head
        self.head.next.prev = node
        self.head.next = node

    def get(self, key: int) -> int:
        if key in self.cache:
            node = self.cache[key]
            self._remove(node)
            self._insert(node)
            return node.val
        return -1

    def put(self, key: int, value: int) -> None:
        if key in self.cache:
            self._remove(self.cache[key])
        node = Node(key, value)
        self.cache[key] = node
        self._insert(node)
        if len(self.cache) > self.cap:
            lru = self.tail.prev
            self._remove(lru)
            del self.cache[lru.key]`,
    isSolved: false,
  },
  {
    id: "q-rag-architecture",
    title: "Architecting a Low-Latency RAG Retrieval Pipeline",
    category: "AI Engineering",
    topic: "Generative AI & LLMs",
    difficulty: "Hard",
    estimatedMinutes: 45,
    companyTags: ["OpenAI", "Anthropic", "Cohere", "Microsoft"],
    roleTags: ["AI Engineer", "ML Engineer", "LLM Systems Engineer"],
    whyAsked: "Assesses production generative AI knowledge: chunking strategies, semantic embedding models, vector indexing algorithms (HNSW), re-ranking, and hallucination reduction.",
    expectedSkills: ["Vector Databases", "Embeddings", "HNSW vs IVF Indexing", "Cross-Encoder Re-ranking", "Context Window Optimization"],
    hints: [
      "Chunking size determines semantic coherence vs contextual loss. Consider parent-document retrieval or recursive character chunking with overlap.",
      "Bi-encoder embedding search is fast but low precision; adding a cross-encoder re-ranker on top-K results dramatically improves MRR.",
    ],
    approach: "Design dual-stage retrieval: 1. Dense retrieval using HNSW vector database (Pinecone/Milvus) with cosine similarity fetching top 50 chunks; 2. Cross-encoder re-ranking model (e.g. BGE-reranker) scoring top 5 chunks; 3. Contextual prompt compression and grounding guardrails.",
    timeComplexity: "Embedding inference: ~15ms | Vector search: <10ms | Re-ranking: ~40ms | Total p95 latency: <80ms",
    spaceComplexity: "Vector dimensions * float32 * number of document vectors",
    isSolved: false,
  },
  {
    id: "q-system-design-chat",
    title: "Design a Real-Time Distributed Chat System",
    category: "System Design",
    topic: "Distributed Systems & Networking",
    difficulty: "Hard",
    estimatedMinutes: 45,
    companyTags: ["Meta", "Discord", "Slack", "Telegram"],
    roleTags: ["Backend Engineer", "Software Engineer", "System Architect"],
    whyAsked: "Examines stateful WebSockets vs stateless HTTP, message ordering with distributed IDs, offline message queuing, and group fanout architecture.",
    expectedSkills: ["WebSockets", "Pub/Sub (Redis / Kafka)", "Cassandra / ScyllaDB", "Snowflake ID Generation", "Connection Managers"],
    hints: [
      "HTTP polling has unacceptable battery and latency overhead; bidirectional persistent TCP/WebSockets are required.",
      "How do two users connected to different gateway servers exchange messages? (Distributed Pub/Sub broker).",
      "Message history needs high write throughput and sequential key ranges (NoSQL Wide-column store like Cassandra).",
    ],
    approach: "Client connects to API Gateway -> routes to Chat Service establishing sticky WebSocket connection registered in Session Store (Redis). When user A messages user B: message published to Kafka/Redis channel; gateway holding user B's socket delivers message. Messages persisted asynchronously in Cassandra keyed by `(channel_id, message_id)`.",
    isSolved: false,
  },
  {
    id: "q-behavioral-conflict",
    title: "Tell me about a time you strongly disagreed with a senior engineer or technical lead.",
    category: "Behavioral",
    topic: "Conflict Resolution & Technical Debate",
    difficulty: "Medium",
    estimatedMinutes: 20,
    companyTags: ["Amazon", "Google", "Meta", "Stripe"],
    roleTags: ["Software Engineer", "AI Engineer", "All Roles"],
    whyAsked: "Evaluates emotional maturity, adherence to empirical evidence over ego, constructive disagreement, and commitment once a decision is finalized (Disagree and Commit).",
    expectedSkills: ["STAR Method", "Empirical Benchmarking", "Empathy", "Professional Communication"],
    hints: [
      "Avoid framing the disagreement as personal or dogmatic ('I was right and they were stubborn').",
      "Demonstrate how you gathered objective metrics, benchmarks, or prototypes to inform the discussion.",
      "Conclude with positive business impact and mutual respect.",
    ],
    approach: "Use the STAR framework: Situation (high-throughput pipeline architectural choice); Task (resolve conflict between GraphQL vs gRPC); Action (built an isolated load benchmark measuring payload size and CPU latency); Result (data showed gRPC gave 3.4x throughput gain, lead adopted gRPC, project delivered on schedule).",
    isSolved: false,
  },
];
