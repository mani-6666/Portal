import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";
import Login from "./Login";

export default function Signup() {
  const { signup } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState(""); // NEW
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !email || !password || !role) {
      alert("Please fill all fields including role");
      return;
    }

    signup(name, email, password, role);
  };

  return (
    <>
      <div
        className="w-full h-screen bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1470&q=80')",
        }}
      >
        <div className="bg-white w-[400px] rounded-3xl shadow-xl p-10">
          <h3 className="text-gray-700 text-lg font-medium">
            Welcome to <span className="text-blue-700 font-semibold">HRMS Pro</span>
          </h3> 

          <h1 className="text-3xl font-medium mt-4 mb-8">Create Account</h1>

          <form onSubmit={handleSubmit} className="space-y-2">
            
            {/* Full Name */}
            <div>
              <label className="block mb-2 text-gray-700 text-sm font-medium">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full h-8 border border-gray-300 rounded-md px-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm font-small"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block mb-2 text-gray-700 text-sm font-medium">
                Email Address
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-8 border border-gray-300 rounded-md px-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm font-small"
              />
            </div>

            {/* Role Dropdown */}
            <div>
              <label className="block mb-2 text-gray-700 text-sm font-medium">
                Select Role
              </label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full h-8 border border-gray-300 rounded-md px-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm font-small"
              >
                <option value="">Choose a role</option>
                <option value="HR Admin">Admin</option>
                <option value="Manager">Manager</option>
                <option value="Team Lead">Team Lead</option>
                <option value="Employee">Employee</option>
              </select>
            </div>

            {/* Password */}
            <div>
              <label className="block mb-2 text-gray-700 text-sm font-medium">
                Password
              </label>
              <input
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full h-8 border border-gray-300 rounded-md px-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm font-small"
              />
            </div>

            {/* Sign Up Button */}
            <button
              className="w-full h-9 bg-blue-600 text-white text-medium font-semibold rounded-md shadow-md hover:bg-blue-700 transition-all "
              type="submit"
            >
              Sign Up
            </button>
          </form>

          {/* Login Link */}
          <p className="text-center text-sm text-gray-600 mt-6">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-blue-600 font-medium hover:underline"
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}
