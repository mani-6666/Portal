/* --------------------------------------------------
   EMPLOYEES TABLE (Extended)
-------------------------------------------------- */
export const employees = [
  { id: 1, name: "Amit Sharma", role: "Software Developer", email: "amit.sharma@company.com" },
  { id: 2, name: "Sneha Reddy", role: "QA Engineer", email: "sneha.reddy@company.com" },
  { id: 3, name: "Rahul Verma", role: "UI/UX Designer", email: "rahul.verma@company.com" },
  { id: 4, name: "Pooja Singh", role: "Business Analyst", email: "pooja.singh@company.com" },
  { id: 5, name: "Vishal Patel", role: "Frontend Developer", email: "vishal.patel@company.com" },
  { id: 6, name: "Priya Nair", role: "Backend Developer", email: "priya.nair@company.com" },
  { id: 7, name: "Arjun Kumar", role: "DevOps Engineer", email: "arjun.kumar@company.com" },
  { id: 8, name: "Kavya Iyer", role: "Product Manager", email: "kavya.iyer@company.com" },
  { id: 9, name: "Rohan Gupta", role: "Data Analyst", email: "rohan.gupta@company.com" },
  { id: 10, name: "Ananya Das", role: "HR Manager", email: "ananya.das@company.com" }
];

  /* --------------------------------------------------
    LEAVE REQUESTS TABLE (Extended)
  -------------------------------------------------- */
  export const approvedLeaves = [
    {
      id: 101,
      employeeId: 3,
      leaveType: "Vacation",
      reason: "Wedding ceremony",
      fromDate: "2025-11-20",
      toDate: "2025-11-22",
      status: "Approved",
      requestedAt: "2025-11-10",
      approvedAt: "2025-11-12",
      approvedBy: 10    
    },
    {
      id: 102,
      employeeId: 4,
      leaveType: "Medical",
      reason: "Medical checkup",
      fromDate: "2025-11-15",
      toDate: "2025-11-15",
      status: "Approved",
      requestedAt: "2025-11-10",
      approvedAt: "2025-11-11",
      approvedBy: 10
    },
    {
      id: 103,
      employeeId: 6,
      leaveType: "Vacation",
      reason: "Annual vacation",
      fromDate: "2025-11-25",
      toDate: "2025-11-29",
      status: "Approved",
      requestedAt: "2025-11-05",
      approvedAt: "2025-11-06",
      approvedBy: 10
    },
    {
      id: 104,
      employeeId: 7,
      leaveType: "Personal",
      reason: "Personal work",
      fromDate: "2025-12-01",
      toDate: "2025-12-01",
      status: "Approved",
      requestedAt: "2025-11-28",
      approvedAt: "2025-11-29",
      approvedBy: 10
    },
    {
      id: 105,
      employeeId: 9,
      leaveType: "Emergency",
      reason: "Family emergency",
      fromDate: "2025-11-18",
      toDate: "2025-11-19",
      status: "Approved",
      requestedAt: "2025-11-17",
      approvedAt: "2025-11-17",
      approvedBy: 10
    }
  ];


  export const rejectedLeaves = [
    {
      id: 201,
      employeeId: 1,
      leaveType: "Personal",
      reason: "Personal trip",
      fromDate: "2025-11-28",
      toDate: "2025-11-30",
      status: "Rejected",
      requestedAt: "2025-11-20",
      rejectedAt: "2025-11-22",
      rejectedBy: 10,
      rejectionReason: "Project deadline approaching"
    },
    {
      id: 202,
      employeeId: 8,
      leaveType: "Official",
      reason: "Conference attendance",
      fromDate: "2025-12-15",
      toDate: "2025-12-17",
      status: "Rejected",
      requestedAt: "2025-12-01",
      rejectedAt: "2025-12-02",
      rejectedBy: 10,
      rejectionReason: "Critical sprint planning scheduled"
    },
    {
      id: 203,
      employeeId: 5,
      leaveType: "Vacation",
      reason: "Vacation",
      fromDate: "2025-11-22",
      toDate: "2025-11-26",
      status: "Rejected",
      requestedAt: "2025-11-15",
      rejectedAt: "2025-11-16",
      rejectedBy: 10,
      rejectionReason: "Insufficient notice period"
    }
  ];


  export const leaveRequests = [
    {
      id: 1,
      employeeId: 1,
      leaveType: "Sick",
      reason: "Fever and cold",
      fromDate: "2025-12-05",
      toDate: "2025-12-06",
      status: "Pending",
      requestedAt: "2025-11-30"
    },
    {
      id: 2,
      employeeId: 2,
      leaveType: "Personal",
      reason: "Family function",
      fromDate: "2025-12-10",
      toDate: "2025-12-12",
      status: "Pending",
      requestedAt: "2025-12-01"
    },
    {
      id: 3,
      employeeId: 5,
      leaveType: "Vacation",
      reason: "Travel trip",
      fromDate: "2025-12-03",
      toDate: "2025-12-05",
      status: "Pending",
      requestedAt: "2025-11-29"
    },
    {
      id: 4,
      employeeId: 8,
      leaveType: "Personal",
      reason: "House relocation",
      fromDate: "2025-12-20",
      toDate: "2025-12-22",
      status: "Pending",
      requestedAt: "2025-12-02"
    },
    {
      id: 5,
      employeeId: 10,
      leaveType: "Training",
      reason: "Professional development course",
      fromDate: "2025-12-18",
      toDate: "2025-12-19",
      status: "Pending",
      requestedAt: "2025-12-03"
    },
    {
      id: 6,
      employeeId: 3,
      leaveType: "Medical",
      reason: "Medical appointment",
      fromDate: "2025-12-09",
      toDate: "2025-12-09",
      status: "Pending",
      requestedAt: "2025-12-04"
    }
  ];


/* --------------------------------------------------
   PERFORMANCE REVIEWS TABLE (Extended)
-------------------------------------------------- */
export const performanceReviews = [
  // ===================== 2022 =====================
  { id: 1, employeeId: 1, rating: 72, comment: "Learning phase", reviewedBy: 101, month: 2, year: 2022 },
  { id: 2, employeeId: 2, rating: 75, comment: "Improving QA skills", reviewedBy: 101, month: 4, year: 2022 },
  { id: 3, employeeId: 3, rating: 78, comment: "Creative but inconsistent", reviewedBy: 101, month: 6, year: 2022 },
  { id: 4, employeeId: 4, rating: 70, comment: "Needs domain knowledge", reviewedBy: 101, month: 8, year: 2022 },
  { id: 5, employeeId: 5, rating: 80, comment: "Good frontend basics", reviewedBy: 101, month: 10, year: 2022 },

  // ===================== 2023 =====================
  { id: 6, employeeId: 1, rating: 78, comment: "Steady progress", reviewedBy: 101, month: 1, year: 2023 },
  { id: 7, employeeId: 2, rating: 82, comment: "Automation improving", reviewedBy: 101, month: 3, year: 2023 },
  { id: 8, employeeId: 3, rating: 85, comment: "Strong UI concepts", reviewedBy: 101, month: 5, year: 2023 },
  { id: 9, employeeId: 4, rating: 76, comment: "Better communication", reviewedBy: 101, month: 7, year: 2023 },
  { id: 10, employeeId: 5, rating: 88, comment: "Reliable frontend delivery", reviewedBy: 101, month: 9, year: 2023 },
  { id: 11, employeeId: 6, rating: 90, comment: "Backend stability", reviewedBy: 101, month: 11, year: 2023 },

  // ===================== 2024 =====================
  { id: 12, employeeId: 1, rating: 85, comment: "Good skills", reviewedBy: 101, month: 11, year: 2024 },
  { id: 13, employeeId: 2, rating: 90, comment: "Excellent QA", reviewedBy: 101, month: 11, year: 2024 },
  { id: 14, employeeId: 3, rating: 88, comment: "Creative UI", reviewedBy: 101, month: 10, year: 2024 },
  { id: 15, employeeId: 4, rating: 75, comment: "Needs improvement", reviewedBy: 101, month: 9, year: 2024 },
  { id: 16, employeeId: 5, rating: 92, comment: "Strong frontend", reviewedBy: 101, month: 8, year: 2024 },
  { id: 17, employeeId: 6, rating: 95, comment: "Excellent backend", reviewedBy: 101, month: 7, year: 2024 },
  { id: 18, employeeId: 7, rating: 85, comment: "Good DevOps", reviewedBy: 101, month: 6, year: 2024 },
  { id: 19, employeeId: 8, rating: 98, comment: "Great leadership", reviewedBy: 101, month: 5, year: 2024 },
  { id: 20, employeeId: 9, rating: 78, comment: "Average analytics", reviewedBy: 101, month: 4, year: 2024 },
  { id: 21, employeeId: 10, rating: 88, comment: "Good HR", reviewedBy: 101, month: 3, year: 2024 },

  // ===================== 2025 =====================
  { id: 22, employeeId: 1, rating: 88, comment: "Senior-level contribution", reviewedBy: 101, month: 1, year: 2025 },
  { id: 23, employeeId: 2, rating: 92, comment: "QA lead performance", reviewedBy: 101, month: 2, year: 2025 },
  { id: 24, employeeId: 3, rating: 90, comment: "Excellent UX thinking", reviewedBy: 101, month: 3, year: 2025 },
  { id: 25, employeeId: 4, rating: 82, comment: "Improved business analysis", reviewedBy: 101, month: 4, year: 2025 },
  { id: 26, employeeId: 5, rating: 94, comment: "Frontend ownership", reviewedBy: 101, month: 5, year: 2025 },
  { id: 27, employeeId: 6, rating: 97, comment: "Architect-level backend", reviewedBy: 101, month: 6, year: 2025 },
  { id: 28, employeeId: 7, rating: 90, comment: "DevOps excellence", reviewedBy: 101, month: 7, year: 2025 },
  { id: 29, employeeId: 8, rating: 99, comment: "Outstanding product leadership", reviewedBy: 101, month: 8, year: 2025 },
  { id: 30, employeeId: 9, rating: 85, comment: "Data-driven insights", reviewedBy: 101, month: 9, year: 2025 },
  { id: 31, employeeId: 10, rating: 90, comment: "Strong people management", reviewedBy: 101, month: 10, year: 2025 }
];



/* --------------------------------------------------
   TASKS TABLE (Extended)
-------------------------------------------------- */
export const tasks = [
  {
    id: 1,
    employeeId: 1,
    project: "HR Management Portal",
    title: "Fix login API issues",
    priority: "High",
    deadline: "2025-12-05",
    status: "Assigned"
  },
  {
    id: 2,
    employeeId: 2,
    project: "Automation Testing",
    title: "Write test scripts for leave module",
    priority: "Medium",
    deadline: "2025-12-08",
    status: "In Progress"
  },
  {
    id: 3,
    employeeId: 5,
    project: "Frontend UI Enhancements",
    title: "Improve dashboard UI",
    priority: "Low",
    deadline: "2025-12-15",
    status: "Assigned"
  },
  {
    id: 4,
    employeeId: 3,
    project: "Mobile App Redesign",
    title: "Create wireframes for new employee app",
    priority: "Medium",
    deadline: "2025-12-10",
    status: "In Progress"
  },
  {
    id: 5,
    employeeId: 6,
    project: "API Development",
    title: "Build REST API for performance review module",
    priority: "High",
    deadline: "2025-12-12",
    status: "In Progress"
  },
  {
    id: 6,
    employeeId: 7,
    project: "Infrastructure Setup",
    title: "Configure CI/CD pipeline for production",
    priority: "High",
    deadline: "2025-12-07",
    status: "Completed"
  },
  {
    id: 7,
    employeeId: 4,
    project: "Requirements Analysis",
    title: "Gather requirements for payroll system",
    priority: "Medium",
    deadline: "2025-12-20",
    status: "Assigned"
  },
  {
    id: 8,
    employeeId: 8,
    project: "Product Roadmap",
    title: "Define Q1 2026 product priorities",
    priority: "Low",
    deadline: "2025-12-18",
    status: "In Progress"
  },
  {
    id: 9,
    employeeId: 9,
    project: "Data Analytics",
    title: "Create attendance trend analysis report",
    priority: "Medium",
    deadline: "2025-12-14",
    status: "Assigned"
  },
  {
    id: 10,
    employeeId: 1,
    project: "Bug Fixes",
    title: "Resolve reported issues in task management module",
    priority: "High",
    deadline: "2025-12-06",
    status: "In Progress"
  },
  {
    id: 11,
    employeeId: 2,
    project: "Quality Assurance",
    title: "Perform regression testing for latest release",
    priority: "Medium",
    deadline: "2025-12-11",
    status: "Assigned"
  },
  {
    id: 12,
    employeeId: 5,
    project: "Frontend UI Enhancements",
    title: "Implement responsive design for reports page",
    priority: "Low",
    deadline: "2025-12-09",
    status: "Completed"
  },
  {
    id: 13,
    employeeId: 6,
    project: "Database Optimization",
    title: "Optimize database queries for better performance",
    priority: "High",
    deadline: "2025-12-16",
    status: "Assigned"
  },
  {
    id: 14,
    employeeId: 10,
    project: "HR Initiatives",
    title: "Organize team building workshop",
    priority: "Medium",
    deadline: "2025-12-13",
    status: "In Progress"
  }
];


/* --------------------------------------------------
   PROJECTS TABLE (New)
-------------------------------------------------- */
export const projects = [
  {
    id: 1,
    name: "HR Management Portal",
    description: "Build complete HR operations system",
    assignedTo: [1, 2]
  },
  {
    id: 2,
    name: "Payroll Automation System",
    description: "Automate salary and tax calculations",
    assignedTo: [2]
  },
  {
    id: 3,
    name: "Mobile Attendance App",
    description: "Employee attendance tracking mobile app",
    assignedTo: [5]
  }
];


/* --------------------------------------------------
   PROJECTS TABLE (Dummy Data)
-------------------------------------------------- */
export const project = [
  {
    id: 1,
    name: "HR Management Portal",
    description: "Build complete HR operations system",
    tasks: [
      {
        id: 1,
        taskName: "Fix Login UI",
        status: "Pending",
        deadline: "2025-12-10"
      },
      {
        id: 2,
        taskName: "Integrate Employee API",
        status: "In Progress",
        deadline: "2025-12-12"
      },
      {
        id: 3,
        taskName: "Design Dashboard Page",
        status: "Pending",
        deadline: "2025-12-20"
      }
    ]
  },

  {
    id: 2,
    name: "Payroll Automation System",
    description: "Automate salary and tax calculations",
    tasks: [
      {
        id: 1,
        taskName: "Create Salary Calculation Module",
        status: "Pending",
        deadline: "2025-12-15"
      },
      {
        id: 2,
        taskName: "Add Tax Deduction Logic",
        status: "In Progress",
        deadline: "2025-12-18"
      }
    ]
  },

  {
    id: 3,
    name: "Mobile Attendance App",
    description: "Employee attendance tracking mobile app",
    tasks: [
      {
        id: 1,
        taskName: "Build GPS Attendance Feature",
        status: "Pending",
        deadline: "2025-12-30"
      }
    ]
  }
];
