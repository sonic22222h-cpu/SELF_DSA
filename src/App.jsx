import { useState, useEffect } from "react";

const PHASES = [
  {
    id: 1,
    label: "Phase 1",
    title: "Foundations",
    period: "May 1 – May 31",
    color: "#00C9A7",
    accent: "#00a389",
    weeks: [
      {
        week: 1,
        dates: "May 1–7",
        topic: "Arrays & Strings",
        emoji: "📦",
        problems: [
          "Contains Duplicate",
          "Valid Anagram",
          "Two Sum",
          "Group Anagrams",
          "Top K Frequent Elements",
          "Product of Array Except Self",
          "Longest Consecutive Sequence",
        ],
        tip: "Focus on index manipulation and in-place operations.",
      },
      {
        week: 2,
        dates: "May 8–14",
        topic: "Two Pointers & Sliding Window",
        emoji: "🪟",
        problems: [
          "Valid Palindrome",
          "3Sum",
          "Container With Most Water",
          "Best Time to Buy & Sell Stock",
          "Longest Substring Without Repeating Chars",
          "Longest Repeating Character Replacement",
          "Minimum Window Substring",
        ],
        tip: "Master the expand/shrink window pattern first.",
      },
      {
        week: 3,
        dates: "May 15–21",
        topic: "Hashing & Prefix Sum",
        emoji: "🗂️",
        problems: [
          "Subarray Sum Equals K",
          "Contiguous Array",
          "Find Pivot Index",
          "Range Sum Query",
          "Longest Subarray with Equal 0s & 1s",
          "Maximum Size Subarray Sum Equals k",
          "Count Number of Nice Subarrays",
        ],
        tip: "HashMap + prefix sum is a killer combo. Practice both.",
      },
      {
        week: 4,
        dates: "May 22–28",
        topic: "Stack & Queue",
        emoji: "🥞",
        problems: [
          "Valid Parentheses",
          "Min Stack",
          "Evaluate Reverse Polish Notation",
          "Generate Parentheses",
          "Daily Temperatures",
          "Car Fleet",
          "Largest Rectangle in Histogram",
        ],
        tip: "Monotonic stack = think about 'next greater/smaller element' problems.",
      },
      {
        week: 5,
        dates: "May 29–31",
        topic: "Linked Lists",
        emoji: "🔗",
        problems: [
          "Reverse Linked List",
          "Merge Two Sorted Lists",
          "Linked List Cycle",
          "Reorder List",
        ],
        tip: "Draw the pointer changes. Use dummy head nodes.",
      },
    ],
  },
  {
    id: 2,
    label: "Phase 2",
    title: "NeetCode 150 Patterns",
    period: "Jun 1 – Jun 30",
    color: "#845EF7",
    accent: "#6741d9",
    weeks: [
      {
        week: 6,
        dates: "Jun 1–7",
        topic: "Binary Trees & BST",
        emoji: "🌲",
        problems: [
          "Invert Binary Tree",
          "Max Depth of Binary Tree",
          "Same Tree",
          "Subtree of Another Tree",
          "LCA of Binary Tree",
          "Level Order Traversal",
          "Validate BST",
        ],
        tip: "Recursion IS the pattern. Trust the call stack.",
      },
      {
        week: 7,
        dates: "Jun 8–14",
        topic: "Heaps & Priority Queues",
        emoji: "⛰️",
        problems: [
          "Kth Largest Element in Array",
          "Last Stone Weight",
          "K Closest Points to Origin",
          "Task Scheduler",
          "Design Twitter",
          "Find Median from Data Stream",
          "Top K Frequent Words",
        ],
        tip: "JS has no built-in heap — implement MinHeap or use a sorted array workaround.",
      },
      {
        week: 8,
        dates: "Jun 15–21",
        topic: "Graphs — BFS & DFS",
        emoji: "🕸️",
        problems: [
          "Number of Islands",
          "Clone Graph",
          "Max Area of Island",
          "Pacific Atlantic Water Flow",
          "Surrounded Regions",
          "Rotting Oranges",
          "Course Schedule",
        ],
        tip: "BFS = shortest path in unweighted graph. DFS = connectivity, cycles.",
      },
      {
        week: 9,
        dates: "Jun 22–30",
        topic: "Backtracking",
        emoji: "🔙",
        problems: [
          "Subsets",
          "Combination Sum",
          "Permutations",
          "Subsets II",
          "Combination Sum II",
          "Word Search",
          "Palindrome Partitioning",
        ],
        tip: "Template: choose → explore → unchoose. Always.",
      },
    ],
  },
  {
    id: 3,
    label: "Phase 3",
    title: "DP, Blind 75 & Mocks",
    period: "Jul 1 – Jul 31",
    color: "#FF6B6B",
    accent: "#e03131",
    weeks: [
      {
        week: 10,
        dates: "Jul 1–7",
        topic: "Dynamic Programming (1D)",
        emoji: "🧩",
        problems: [
          "Climbing Stairs",
          "House Robber",
          "House Robber II",
          "Longest Palindromic Substring",
          "Palindromic Substrings",
          "Decode Ways",
          "Coin Change",
        ],
        tip: "Define dp[i] clearly before writing any code.",
      },
      {
        week: 11,
        dates: "Jul 8–14",
        topic: "DP (2D) + Greedy",
        emoji: "🔢",
        problems: [
          "Unique Paths",
          "Longest Common Subsequence",
          "Edit Distance",
          "Jump Game",
          "Jump Game II",
          "Gas Station",
          "Partition Equal Subset Sum",
        ],
        tip: "Greedy = locally optimal choice leads to global optimal. Prove it or use DP.",
      },
      {
        week: 12,
        dates: "Jul 15–21",
        topic: "Tries, Binary Search & Bit Manipulation",
        emoji: "🔍",
        problems: [
          "Implement Trie",
          "Search Suggestions System",
          "Binary Search",
          "Search in Rotated Sorted Array",
          "Find Min in Rotated Sorted Array",
          "Number of 1 Bits",
          "Missing Number",
        ],
        tip: "Binary search template: [lo, hi] closed interval. Trie for prefix problems.",
      },
      {
        week: 13,
        dates: "Jul 22–31",
        topic: "Revision & Mock Interview Blitz",
        emoji: "🏆",
        problems: [
          "Blind 75 — Easy pass (timed)",
          "Blind 75 — Medium pass (timed)",
          "Mock Interview #1 (2 Mediums in 45 min)",
          "Mock Interview #2 (1 Hard in 45 min)",
          "Mock Interview #3 (Mixed)",
          "Revisit all flagged problems",
          "System Design basics review",
        ],
        tip: "Simulate real interviews: no hints, timer on, explain out loud.",
      },
    ],
  },
];

const STORAGE_KEY = "dsa-tracker-v1";

export default function App() {
  const [checked, setChecked] = useState({});
  const [activePhase, setActivePhase] = useState(1);
  const [expandedWeek, setExpandedWeek] = useState(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setChecked(JSON.parse(stored));
    } catch {}
  }, []);

  const toggle = (key) => {
    const next = { ...checked, [key]: !checked[key] };
    setChecked(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {}
  };

  const totalProblems = PHASES.flatMap((p) =>
    p.weeks.flatMap((w) => w.problems)
  ).length;
  const solvedCount = Object.values(checked).filter(Boolean).length;
  const progressPct = Math.round((solvedCount / totalProblems) * 100);

  const phase = PHASES.find((p) => p.id === activePhase);

  const phaseProblems = phase.weeks.flatMap((w) => w.problems).length;
  const phaseSolved = phase.weeks
    .flatMap((w) => w.problems.map((_, i) => `p${phase.id}w${w.week}p${i}`))
    .filter((k) => checked[k]).length;
  const phasePct = Math.round((phaseSolved / phaseProblems) * 100);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0d0d14",
        fontFamily: "'DM Mono', 'Courier New', monospace",
        color: "#e8e8f0",
      }}
    >
      {/* Header */}
      <div
        style={{
          background: "linear-gradient(135deg, #13131f 0%, #1a1a2e 100%)",
          borderBottom: "1px solid #2a2a3d",
          padding: "28px 32px 24px",
        }}
      >
        <div style={{ maxWidth: 860, margin: "0 auto" }}>
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 16,
            }}
          >
            <div>
              <div
                style={{
                  fontSize: 11,
                  letterSpacing: "0.2em",
                  color: "#7c7c9a",
                  marginBottom: 6,
                  textTransform: "uppercase",
                }}
              >
                3-Month Plan · JavaScript · NeetCode 150 + Blind 75
              </div>
              <h1
                style={{
                  margin: 0,
                  fontSize: 26,
                  fontWeight: 700,
                  color: "#fff",
                  letterSpacing: "-0.5px",
                }}
              >
                DSA Prep Tracker
              </h1>
            </div>
            <div style={{ textAlign: "right" }}>
              <div
                style={{
                  fontSize: 32,
                  fontWeight: 700,
                  color: "#fff",
                  lineHeight: 1,
                }}
              >
                {progressPct}
                <span style={{ fontSize: 16, color: "#7c7c9a" }}>%</span>
              </div>
              <div style={{ fontSize: 11, color: "#7c7c9a", marginTop: 4 }}>
                {solvedCount} / {totalProblems} solved
              </div>
            </div>
          </div>
          {/* Overall progress bar */}
          <div
            style={{
              marginTop: 20,
              background: "#2a2a3d",
              borderRadius: 4,
              height: 6,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                height: "100%",
                width: `${progressPct}%`,
                background:
                  "linear-gradient(90deg, #00C9A7, #845EF7, #FF6B6B)",
                borderRadius: 4,
                transition: "width 0.4s ease",
              }}
            />
          </div>
        </div>
      </div>

      {/* Phase Tabs */}
      <div
        style={{
          background: "#13131f",
          borderBottom: "1px solid #2a2a3d",
        }}
      >
        <div
          style={{
            maxWidth: 860,
            margin: "0 auto",
            display: "flex",
          }}
        >
          {PHASES.map((p) => {
            const pProbs = p.weeks.flatMap((w) => w.problems).length;
            const pSolved = p.weeks
              .flatMap((w) =>
                w.problems.map((_, i) => `p${p.id}w${w.week}p${i}`)
              )
              .filter((k) => checked[k]).length;
            const pct = Math.round((pSolved / pProbs) * 100);
            const isActive = activePhase === p.id;
            return (
              <button
                key={p.id}
                onClick={() => {
                  setActivePhase(p.id);
                  setExpandedWeek(null);
                }}
                style={{
                  flex: 1,
                  padding: "14px 12px",
                  background: "none",
                  border: "none",
                  borderBottom: isActive
                    ? `2px solid ${p.color}`
                    : "2px solid transparent",
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
              >
                <div
                  style={{
                    fontSize: 10,
                    color: isActive ? p.color : "#555",
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    marginBottom: 2,
                  }}
                >
                  {p.label}
                </div>
                <div
                  style={{
                    fontSize: 13,
                    color: isActive ? "#fff" : "#888",
                    fontWeight: isActive ? 600 : 400,
                    marginBottom: 3,
                  }}
                >
                  {p.title}
                </div>
                <div style={{ fontSize: 10, color: "#555" }}>{p.period}</div>
                <div
                  style={{
                    marginTop: 6,
                    background: "#2a2a3d",
                    borderRadius: 3,
                    height: 3,
                  }}
                >
                  <div
                    style={{
                      height: "100%",
                      width: `${pct}%`,
                      background: p.color,
                      borderRadius: 3,
                      transition: "width 0.4s",
                    }}
                  />
                </div>
                <div
                  style={{
                    fontSize: 10,
                    color: isActive ? p.color : "#555",
                    marginTop: 3,
                  }}
                >
                  {pSolved}/{pProbs}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: 860, margin: "0 auto", padding: "24px 20px" }}>
        {/* Phase header */}
        <div
          style={{
            background: `linear-gradient(135deg, ${phase.color}18, ${phase.color}08)`,
            border: `1px solid ${phase.color}33`,
            borderRadius: 12,
            padding: "18px 22px",
            marginBottom: 20,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 12,
          }}
        >
          <div>
            <div
              style={{
                fontSize: 11,
                color: phase.color,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                marginBottom: 4,
              }}
            >
              {phase.period} · 1 hr/day
            </div>
            <div style={{ fontSize: 18, fontWeight: 700, color: "#fff" }}>
              {phase.title}
            </div>
          </div>
          <div style={{ textAlign: "center" }}>
            <div
              style={{ fontSize: 28, fontWeight: 700, color: phase.color }}
            >
              {phasePct}%
            </div>
            <div style={{ fontSize: 11, color: "#7c7c9a" }}>
              {phaseSolved}/{phaseProblems} done
            </div>
          </div>
        </div>

        {/* Weeks */}
        {phase.weeks.map((w) => {
          const isExpanded = expandedWeek === `${phase.id}-${w.week}`;
          const weekSolved = w.problems.filter(
            (_, i) => checked[`p${phase.id}w${w.week}p${i}`]
          ).length;
          const weekPct = Math.round((weekSolved / w.problems.length) * 100);

          return (
            <div
              key={w.week}
              style={{
                background: "#13131f",
                border: `1px solid ${
                  isExpanded ? phase.color + "55" : "#2a2a3d"
                }`,
                borderRadius: 10,
                marginBottom: 12,
                overflow: "hidden",
                transition: "border-color 0.2s",
              }}
            >
              {/* Week header */}
              <div
                onClick={() =>
                  setExpandedWeek(
                    isExpanded ? null : `${phase.id}-${w.week}`
                  )
                }
                style={{
                  padding: "16px 20px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  userSelect: "none",
                }}
              >
                <span style={{ fontSize: 22 }}>{w.emoji}</span>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      flexWrap: "wrap",
                    }}
                  >
                    <span
                      style={{
                        fontSize: 13,
                        fontWeight: 600,
                        color: "#fff",
                      }}
                    >
                      Week {w.week}: {w.topic}
                    </span>
                    <span
                      style={{
                        fontSize: 10,
                        color: "#555",
                        letterSpacing: "0.1em",
                      }}
                    >
                      {w.dates}
                    </span>
                  </div>
                  <div
                    style={{
                      marginTop: 6,
                      background: "#2a2a3d",
                      borderRadius: 3,
                      height: 3,
                      maxWidth: 200,
                    }}
                  >
                    <div
                      style={{
                        height: "100%",
                        width: `${weekPct}%`,
                        background: phase.color,
                        borderRadius: 3,
                        transition: "width 0.3s",
                      }}
                    />
                  </div>
                </div>
                <div style={{ textAlign: "right", minWidth: 60 }}>
                  <div
                    style={{
                      fontSize: 13,
                      color:
                        weekSolved === w.problems.length
                          ? phase.color
                          : "#7c7c9a",
                      fontWeight: 600,
                    }}
                  >
                    {weekSolved}/{w.problems.length}
                  </div>
                  <div style={{ fontSize: 16, color: "#555", marginTop: 2 }}>
                    {isExpanded ? "▲" : "▼"}
                  </div>
                </div>
              </div>

              {/* Expanded problems */}
              {isExpanded && (
                <div
                  style={{
                    borderTop: "1px solid #2a2a3d",
                    padding: "16px 20px 20px",
                  }}
                >
                  {/* Tip */}
                  <div
                    style={{
                      background: `${phase.color}15`,
                      border: `1px solid ${phase.color}30`,
                      borderRadius: 7,
                      padding: "10px 14px",
                      marginBottom: 16,
                      fontSize: 12,
                      color: phase.color,
                    }}
                  >
                    💡 {w.tip}
                  </div>

                  {/* Problem list */}
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 8,
                    }}
                  >
                    {w.problems.map((prob, i) => {
                      const key = `p${phase.id}w${w.week}p${i}`;
                      const done = !!checked[key];
                      return (
                        <div
                          key={i}
                          onClick={() => toggle(key)}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 12,
                            padding: "10px 14px",
                            borderRadius: 7,
                            background: done
                              ? `${phase.color}15`
                              : "#1a1a2e",
                            border: `1px solid ${
                              done ? phase.color + "40" : "#2a2a3d"
                            }`,
                            cursor: "pointer",
                            transition: "all 0.2s",
                          }}
                        >
                          <div
                            style={{
                              width: 18,
                              height: 18,
                              borderRadius: 4,
                              border: `2px solid ${
                                done ? phase.color : "#3a3a55"
                              }`,
                              background: done ? phase.color : "transparent",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              flexShrink: 0,
                              transition: "all 0.2s",
                            }}
                          >
                            {done && (
                              <span
                                style={{
                                  color: "#fff",
                                  fontSize: 11,
                                  fontWeight: 700,
                                }}
                              >
                                ✓
                              </span>
                            )}
                          </div>
                          <span
                            style={{
                              fontSize: 13,
                              color: done ? "#7c7c9a" : "#ddd",
                              textDecoration: done ? "line-through" : "none",
                              transition: "all 0.2s",
                            }}
                          >
                            {prob}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Calendar guide footer */}
      <div
        style={{ maxWidth: 860, margin: "0 auto 40px", padding: "0 20px" }}
      >
        <div
          style={{
            background: "#13131f",
            border: "1px solid #2a2a3d",
            borderRadius: 10,
            padding: "20px 22px",
          }}
        >
          <div
            style={{
              fontSize: 11,
              color: "#7c7c9a",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              marginBottom: 12,
            }}
          >
            📅 Calendar Events to Add
          </div>
          {[
            {
              title: "🧠 DSA Daily Practice (1hr)",
              recur: "Every day 8–9 PM",
              from: "May 1",
              to: "Jul 31",
              color: "#00C9A7",
            },
            {
              title: "🚀 Phase 1 Kickoff",
              recur: "All-day",
              from: "May 1",
              to: "",
              color: "#00C9A7",
            },
            {
              title: "🔥 Phase 2 Kickoff",
              recur: "All-day",
              from: "Jun 1",
              to: "",
              color: "#845EF7",
            },
            {
              title: "🏆 Phase 3 Kickoff",
              recur: "All-day",
              from: "Jul 1",
              to: "",
              color: "#FF6B6B",
            },
            {
              title: "📝 DSA Weekly Revision",
              recur: "Every Sunday 6–7 PM",
              from: "May 3",
              to: "Jul 27",
              color: "#f59f00",
            },
            {
              title: "🎯 Mock Interview",
              recur: "Every 2nd Sunday 7–8 PM",
              from: "May 17",
              to: "Jul 26",
              color: "#f76707",
            },
          ].map((ev, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "8px 0",
                borderBottom: "1px solid #1e1e2e",
              }}
            >
              <div
                style={{
                  width: 3,
                  height: 32,
                  background: ev.color,
                  borderRadius: 2,
                  flexShrink: 0,
                }}
              />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12, color: "#ddd", fontWeight: 600 }}>
                  {ev.title}
                </div>
                <div style={{ fontSize: 11, color: "#555", marginTop: 2 }}>
                  {ev.recur} · {ev.from}
                  {ev.to ? ` → ${ev.to}` : ""}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
