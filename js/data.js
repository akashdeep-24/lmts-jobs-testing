const APP_DATA = {
    jobs: [
        {
            id: 1,
            title: "Frontend Developer",
            company: "Google",
            location: "Mountain View, CA",
            type: "Full-time",
            salary: "$150k - $220k",
            posted: "2 hours ago",
            logo: "https://logo.clearbit.com/google.com"
        },
        {
            id: 2,
            title: "Backend Engineer (Go)",
            company: "Netflix",
            location: "Los Gatos, CA",
            type: "Remote",
            salary: "$180k - $250k",
            posted: "5 hours ago",
            logo: "https://logo.clearbit.com/netflix.com"
        },
        {
            id: 3,
            title: "Fullstack Developer",
            company: "Stripe",
            location: "San Francisco, CA",
            type: "Full-time",
            salary: "$160k - $230k",
            posted: "1 day ago",
            logo: "https://logo.clearbit.com/stripe.com"
        },
        {
            id: 4,
            title: "Data Scientist",
            company: "Meta",
            location: "Menlo Park, CA",
            type: "Full-time",
            salary: "$170k - $240k",
            posted: "1 day ago",
            logo: "https://logo.clearbit.com/meta.com"
        }
    ],

    prep: {
        aptitude: [
            { id: "a1", name: "Quantitative Aptitude", notes: "Number system, Percentages, Ratio...", problems: 120 },
            { id: "a2", name: "Logical Reasoning", notes: "Blood relations, Syllogism, Seating arrangement...", problems: 85 },
            { id: "a3", name: "Verbal Ability", notes: "Sentence correction, RC, Synonyms...", problems: 50 }
        ],
        technical: [
            { id: "t1", name: "Operating Systems", notes: "Processes, Memory management, Deadlocks...", problems: 60 },
            { id: "t2", name: "Computer Networks", notes: "OSI layers, TCP/UDP, DNS, IP addressing...", problems: 45 },
            { id: "t3", name: "DBMS", notes: "SQL, Normalization, ACID properties...", problems: 75 }
        ],
        hr: [
            { id: "h1", name: "Behavioral Questions", notes: "STARR method, Strengths/Weaknesses...", problems: 20 },
            { id: "h2", name: "Case Study Prep", notes: "Solving real-world business problems...", problems: 15 }
        ]
    },

    companies: [
        {
            id: "c1",
            name: "Microsoft",
            hiringProcess: {
                pattern: "Online Test -> 3-4 Technical Rounds -> HR",
                syllabus: "DSA (Focus on Trees/DP), OS, OOPS",
                eligibility: "60%+ throughout, B.Tech/M.Tech",
                tips: "Practice Mock Interviews on LeetCode."
            }
        },
        {
            id: "c2",
            name: "Amazon",
            hiringProcess: {
                pattern: "OA (SDE-1) -> 3 Technical Rounds -> Bar Raiser",
                syllabus: "DSA (Focus on Graphs), Leadership Principles",
                eligibility: "No active backlogs, CGPA 7.0+",
                tips: "Focus heavily on Amazon's 16 Leadership Principles."
            }
        }
    ],

    dsaSheet: [
        {
            topic: "Arrays",
            problems: [
                { name: "Two Sum", difficulty: "Easy", status: "Incomplete", url: "https://leetcode.com/problems/two-sum/" },
                { name: "Maximum Subarray", difficulty: "Medium", status: "Incomplete", url: "https://leetcode.com/problems/maximum-subarray/" },
                { name: "3Sum", difficulty: "Medium", status: "Incomplete", url: "https://leetcode.com/problems/3sum/" }
            ]
        },
        {
            topic: "Strings",
            problems: [
                { name: "Valid Palindrome", difficulty: "Easy", status: "Incomplete", url: "https://leetcode.com/problems/valid-palindrome/" },
                { name: "Longest Substring Without Repeating Characters", difficulty: "Medium", status: "Incomplete", url: "https://leetcode.com/problems/longest-substring-without-repeating-characters/" }
            ]
        },
        {
            topic: "Linked List",
            problems: [
                { name: "Reverse Linked List", difficulty: "Easy", status: "Incomplete", url: "https://leetcode.com/problems/reverse-linked-list/" },
                { name: "Linked List Cycle", difficulty: "Easy", status: "Incomplete", url: "https://leetcode.com/problems/linked-list-cycle/" }
            ]
        }
    ]
};
