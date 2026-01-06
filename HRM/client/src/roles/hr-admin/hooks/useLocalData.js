import { useState, useEffect } from "react";

const KEY = "hr_local_data_v1";
// USE_API can be enabled when backend is ready. Set to true to use backend API instead of localStorage
// To enable: uncomment line below and install axios with: npm install axios
const USE_API = false; // Currently using localStorage + static data

function defaultState() {
  // Generate seeded data to match the Figma example (80 employees, 10 departments, attendance, leaves)
  const departments = Array.from({ length: 10 }).map((_, i) => ({ id: `d${i+1}`, name: `Department ${i+1}` }));

  // Create 80 employees distributed across departments with join dates across months
  const employees = Array.from({ length: 80 }).map((_, i) => {
    const month = i % 12; // spread joins across months
    const year = new Date().getFullYear();
    const joinDate = new Date(year, month, 8 + (i % 20)).toISOString().slice(0,10);
    return {
      id: `e${i+1}`,
      name: `Employee ${i+1}`,
      departmentId: departments[i % departments.length].id,
      position: `Position ${((i % 6) + 1)}`,
      joinDate
    };
  });

  // Attendance: create summarized attendance entries per month by creating multiple records on the 15th of each month
  const attendance = [];
  const presentByMonth = [45, 30, 50, 40, 55, 65, 48, 70, 60, 50, 58, 62]; // sample counts to resemble the Figma wave
  const absentByMonth = [10, 12, 8, 9, 6, 5, 10, 6, 8, 7, 6, 4];
  presentByMonth.forEach((presentCount, m) => {
    for (let i = 0; i < presentCount; i++) {
      attendance.push({ id: `a-p-${m}-${i}`, employeeId: `e${(i%80)+1}`, date: new Date(new Date().getFullYear(), m, 15).toISOString().slice(0,10), status: 'present' });
    }
  });
  absentByMonth.forEach((absentCount, m) => {
    for (let i = 0; i < absentCount; i++) {
      attendance.push({ id: `a-a-${m}-${i}`, employeeId: `e${((i+10)%80)+1}`, date: new Date(new Date().getFullYear(), m, 15).toISOString().slice(0,10), status: 'absent' });
    }
  });

  // Leaves: generate 8 leaves with 2 new requests (recent)
  const leaves = Array.from({ length: 8 }).map((_, i) => {
    const status = i < 8 ? 'pending' : 'approved';
    const created = new Date();
    created.setDate(created.getDate() - (i % 7));
    return {
      id: `l${i+1}`,
      employeeId: `e${(i%80)+1}`,
      from: new Date().toISOString().slice(0,10),
      to: new Date().toISOString().slice(0,10),
      reason: 'Personal',
      status,
      createdAt: created.toISOString()
    };
  });

  return {
    employees,
    departments,
    attendance,
    leaves
  };
}

export default function useLocalData() {
  const [data, setData] = useState(() => {
    try {
      const raw = localStorage.getItem(KEY);
      return raw ? JSON.parse(raw) : defaultState();
    } catch {
      return defaultState();
    }
  });

  // Save data to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(data));
  }, [data]);

  // CRUD helpers
  const addDepartment = async (dept) => {
    setData((d) => ({ ...d, departments: [...d.departments, { id: Date.now().toString(), ...dept }] }));
  };

  const updateDepartment = async (id, changes) => {
    setData((d) => ({ ...d, departments: d.departments.map(dep => dep.id === id ? { ...dep, ...changes } : dep) }));
  };

  const deleteDepartment = async (id) => {
    setData((d) => ({ ...d, departments: d.departments.filter(dep => dep.id !== id) }));
  };

  const addEmployee = async (emp) => {
    setData((d) => ({ ...d, employees: [...d.employees, { id: Date.now().toString(), ...emp }] }));
  };

  const updateEmployee = async (id, changes) => {
    setData((d) => ({ ...d, employees: d.employees.map(emp => emp.id === id ? { ...emp, ...changes } : emp) }));
  };

  const deleteEmployee = async (id) => {
    setData((d) => ({ ...d, employees: d.employees.filter(emp => emp.id !== id) }));
  };

  const addAttendance = (att) =>
    setData((d) => ({ ...d, attendance: [...d.attendance, { id: Date.now().toString(), ...att }] }));

  const addLeave = async (lv) => {
    setData((d) => ({ ...d, leaves: [...d.leaves, { id: Date.now().toString(), ...lv }] }));
  };

  const updateLeave = async (id, changes) => {
    setData((d) => ({ ...d, leaves: d.leaves.map(l => l.id === id ? { ...l, ...changes } : l) }));
  };

  return {
    data,
    setData,
    addDepartment,
    updateDepartment,
    deleteDepartment,
    addEmployee,
    updateEmployee,
    deleteEmployee,
    addAttendance,
    addLeave,
    updateLeave
  };
}
