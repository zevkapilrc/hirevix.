import { PracticeDrill } from "../types";

export const PRACTICE_CATALOG: PracticeDrill[] = [
  {
    id: "prac-sql-window",
    title: "SQL Running Total & Month-over-Month Growth",
    category: "sql",
    difficulty: "intermediate",
    skill: "SQL",
    problemStatement:
      "Write a SQL query calculating the cumulative running total revenue and the month-over-month percentage growth from an e-commerce `orders` table containing `order_date` and `amount`.",
    starterCode: `-- Given: orders(id INT, order_date DATE, amount NUMERIC)
SELECT
    DATE_TRUNC('month', order_date) AS month,
    SUM(amount) AS monthly_revenue
    -- Complete the query using window functions
FROM orders
GROUP BY 1
ORDER BY 1;`,
    hints: [
      "Use SUM(monthly_revenue) OVER (ORDER BY month) for running total.",
      "Use LAG(monthly_revenue) OVER (ORDER BY month) to compute previous month's revenue.",
    ],
    practicePlatform: "SQLBolt / PostgreSQL",
  },
  {
    id: "prac-python-twosum",
    title: "Two Sum with O(n) Hash Map Lookup",
    category: "coding",
    difficulty: "beginner",
    skill: "Python",
    problemStatement:
      "Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to target. Optimize for O(n) time complexity using a dictionary.",
    starterCode: `def two_sum(nums: list[int], target: int) -> list[int]:
    seen = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in seen:
            return [seen[complement], i]
        seen[num] = i
    return []`,
    hints: [
      "Store each number's index as you iterate.",
      "Check if (target - current_number) already exists in the dictionary.",
    ],
    practicePlatform: "Python 3 Interpreter",
  },
  {
    id: "prac-ml-roc-auc",
    title: "Calculating Binary Classification ROC-AUC from Scratch",
    category: "machine_learning",
    difficulty: "intermediate",
    skill: "Machine Learning",
    problemStatement:
      "Implement a function that calculates True Positive Rate (TPR) and False Positive Rate (FPR) across various decision thresholds to construct an ROC curve without using Scikit-Learn.",
    starterCode: `import numpy as np

def compute_roc_curve(y_true: np.ndarray, y_scores: np.ndarray):
    thresholds = np.sort(np.unique(y_scores))[::-1]
    tprs, fprs = [], []
    # Implement TPR and FPR computation per threshold
    return tprs, fprs, thresholds`,
    hints: [
      "TPR = TP / (TP + FN).",
      "FPR = FP / (FP + TN).",
    ],
    practicePlatform: "NumPy / Jupyter",
  },
  {
    id: "prac-sd-url-shortener",
    title: "System Design: Scalable URL Shortener (TinyURL)",
    category: "system_design",
    difficulty: "intermediate",
    skill: "System Design",
    problemStatement:
      "Design a URL shortening service handling 100M new URLs per month with a 10:1 read-to-write ratio, sub-20ms latency, high availability, and 7-character base62 encoding.",
    hints: [
      "Calculate storage requirements over a 5-year retention period (~30TB).",
      "Use distributed ID generators (Snowflake or pre-allocated ranges) to prevent hash collisions.",
      "Introduce Redis read caching for the top 20% hottest URLs (80/20 Pareto rule).",
    ],
    practicePlatform: "System Design Arena",
  },
  {
    id: "prac-react-debounce",
    title: "Custom React Hook: useDebounce",
    category: "coding",
    difficulty: "intermediate",
    skill: "React",
    problemStatement:
      "Build a production-ready custom React hook `useDebounce(value, delay)` that delays updating a search value until the user has stopped typing for the specified millisecond delay.",
    starterCode: `import { useState, useEffect } from 'react';

export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}`,
    hints: [
      "Remember to clear the previous timeout inside the useEffect cleanup function.",
    ],
    practicePlatform: "TypeScript / React Playground",
  },
];
