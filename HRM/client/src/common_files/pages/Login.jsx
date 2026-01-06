import { useState } from "react";

import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

export default function Login() {
  const { login } = useAuth();
  const [role, setRole] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  //  Forgot Password Modal
  const [showModal, setShowModal] = useState(false);
  const [email, setEmail] = useState("");

  //  Verification Code Modal
  const [showVerifyModal, setShowVerifyModal] = useState(false);
  const [otp, setOtp] = useState("");

  //  New Password Modal
  const [showNewPasswordModal, setShowNewPasswordModal] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = (e) => {
  e.preventDefault();

  if (!role) {
    alert("Please select a role");
    return;
  }

  login(username, password, rememberMe, role);
};

  //  Forgot password submit
  const handleForgotSubmit = () => {
    if (!email) {
      alert("Please enter your email");
      return;
    }

    alert(`Reset link sent to: ${email}`);

    setShowModal(false);
    setShowVerifyModal(true);
    setEmail("");
  };

  //  OTP Verify Submit
  const handleOtpVerify = () => {
    if (otp.length !== 4) {
      alert("Please enter a valid 4-digit code");
      return;
    }

    alert("Verification Successful!");

    setShowVerifyModal(false);
    setShowNewPasswordModal(true);
    setOtp("");
  };

  //  New Password Submit
  const handleNewPasswordSubmit = () => {
    if (newPassword.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }
    if (newPassword !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    alert("Password reset successful!");

    setShowNewPasswordModal(false);
    setNewPassword("");
    setConfirmPassword("");
  };

  return (
    <>
      {/* LOGIN PAGE */}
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

          <h1 className="text-3xl font-medium mt-3 mb-6">Login</h1>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Username */}
            <div>
              <label className="block mb-1 text-gray-700 text-sm font-medium">
                Username or Email
              </label>
              <input
                type="text"
                placeholder="Username or email address"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full h-8 border border-gray-300 rounded-md px-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm font-small mt-2"
              />
            </div>

            {/* Role Dropdown */}
            <div>
              <label className="block mb-1 text-gray-700 text-sm font-medium">
              Login As
              </label>

              <select
          
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full h-8 border border-gray-300 rounded-md px-3 mt-2
                focus:outline-none focus:ring-2 focus:ring-blue-500
                text-sm bg-white"
              >
                <option value="">Select</option>
                <option value="HR_ADMIN">HR Admin</option>
                <option value="MANAGER">Manager</option>
                <option value="TEAM_LEAD">Team Lead</option>
                <option value="EMPLOYEE">Employee</option>
              </select>
            </div>


            {/* Password */}
            <div>
              <label className="block mb-2 text-gray-700 text-sm font-medium">
                Password
              </label>

              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full h-8 border border-gray-300 rounded-md px-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm font-small mb-4 mt-1"
              />

              <div className="flex items-center justify-between mt-2">
                <label className="flex items-center gap-2 text-sm text-gray-700">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={() => setRememberMe(!rememberMe)}
                    className="w-4 h-4 cursor-pointer"
                  />
                Remember me
                </label>

                <button
                  type="button"
                  onClick={() => setShowModal(true)}
                  className="text-blue-600 text-sm font-medium"
                >
                  Forgot Password
                </button>
              </div>
            </div>

            <button
              className="w-full h-9 bg-blue-600 text-white text-medium font-semibold rounded-md shadow-md hover:bg-blue-700 transition-all"
              type="submit"
            >
              Login
            </button>
            {/* Login Link */}
             <p className="text-center text-sm text-gray-600 mt-6">
              Don't have an account?{" "}
              <Link
                to="/"
                className="text-blue-600 font-medium hover:underline"
              >
               Register
              </Link>
           </p>
          </form>
        </div>
      </div>

      {/* EMAIL MODAL */}
      {showModal && (
        <div className="fixed inset-0 flex justify-center items-center bg-black bg-opacity-50">
          <div className="bg-white rounded-2xl shadow-xl w-[400px] p-6 relative">

            <button
              onClick={() => setShowModal(false)}
              className="absolute right-4 top-4 text-gray-500 text-sm"
            >
              ✕
            </button>

            <h2 className="text-2xl font-semibold mb-6 text-center">
              Reset Password
            </h2>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full h-8 border border-gray-300 rounded-md px-3 focus:ring-2 focus:ring-blue-500 mb-5"
            />

            <button
              onClick={handleForgotSubmit}
              className="w-full h-9 bg-blue-600 text-white rounded-md"
            >
              Send Reset Link
            </button>
          </div>
        </div>
      )}

      {/* VERIFICATION CODE MODAL */}
      {showVerifyModal && (
        <div className="fixed inset-0 flex justify-center items-center bg-black bg-opacity-50">
          <div className="bg-white rounded-2xl shadow-xl w-[400px] p-6 relative">

            <button
              onClick={() => setShowVerifyModal(false)}
              className="absolute right-4 top-4 text-gray-500 text-sm"
            >
              ✕
            </button>

            <h2 className="text-2xl font-semibold mb-2 text-center">Verification</h2>

            <p className="text-gray-600 text-sm mb-5  text-center">
              We have sent verification code!
            </p>

            

            <input
              type="text"
              maxLength="4"
              placeholder="e.g.1234"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="w-full h-8 border border-gray-300 rounded-md px-3 focus:ring-2 focus:ring-blue-500 mb-3"
            />

            <button
              onClick={handleOtpVerify}
              className="w-full h-9 bg-blue-600 text-white  mt-4 rounded-md"
            >
              Submit
            </button>
          </div>
        </div>
      )}

      {/* NEW PASSWORD MODAL */}
      {showNewPasswordModal && (
        <div className="fixed inset-0 flex justify-center items-center bg-black bg-opacity-50">
          <div className="bg-white rounded-2xl shadow-xl w-[400px] p-6 relative">

            <button
              onClick={() => setShowNewPasswordModal(false)}
              className="absolute right-4 top-4 text-gray-500 text-sm"
            >
              ✕
            </button>

            <h2 className="text-2xl font-semibold mb-1 text-center">
            New Password
            </h2>
            <p className="text-gray-600 text-sm mt-1 mb-5 text-center">
              Set your new password 
            </p>


            <input
              type="password"
              placeholder="Enter new password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full h-8 border border-gray-300 rounded-md px-3 focus:ring-2 focus:ring-blue-500 mb-3"
            />

            <input
              type="password"
              placeholder="Confirm password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
             className="w-full h-8 border border-gray-300 rounded-md px-3 focus:ring-2 focus:ring-blue-500 mb-3"
            />

            <button
              onClick={handleNewPasswordSubmit}
              className="w-full h-9 bg-blue-600 text-white rounded-md"
            >
              Confirm
            </button>
          </div>
        </div>
      )}
    </>
  );
}
