import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import TaskAssignment from "./pages/TaskAssignment";
import TeamOverview from "./pages/TeamOverview";
import WorkReports from "./pages/WorkReports";


export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/tasks" element={<TaskAssignment />} />
        <Route path="/team" element={<TeamOverview />} />
        <Route path="/reports" element={<WorkReports />} />
        
        
      </Routes>
    </BrowserRouter>
  );
}
