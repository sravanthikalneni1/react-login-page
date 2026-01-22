import React, { useState } from "react";
import "./Login.css";
import { FaGoogle, FaMicrosoft } from "react-icons/fa";

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [isSignup, setIsSignup] = useState(false);
  const [isOtpPage, setIsOtpPage] = useState(false);

  const [signupData, setSignupData] = useState({
    email: "",
    phone: "",
    password: "",
    otp: "      " // 6 boxes (6 spaces)
  });

  const isContinueEnabled =
    signupData.email.trim() !== "" || signupData.phone.trim() !== "";

  // OTP change handler
  const handleOtpChange = (index, value) => {
    if (!/^[0-9]?$/.test(value)) return;

    const otpArray = signupData.otp.split("");
    otpArray[index] = value || " ";
    const newOtp = otpArray.join("");

    setSignupData({ ...signupData, otp: newOtp });

    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      if (nextInput) nextInput.focus();
    }
  };

  return (
    <div className="login-container">
      {/* LEFT SIDE */}
      <div className="left-panel">
        <div className="doctor-icon">👩‍⚕️</div>
      </div>

      {/* RIGHT SIDE */}
      <div className="right-panel">
        {!isSignup && !isOtpPage && (
          <button className="signup-btn" onClick={() => setIsSignup(true)}>
            Sign Up
          </button>
        )}

        <div className="login-box fade-slide">
          {/* ================= OTP PAGE ================= */}
          {isOtpPage ? (
            <>
              <h2 style={{ textAlign: "center", marginBottom: "10px" }}>
                Enter OTP
              </h2>

              <div className="otp-box-container">
                {signupData.otp.split("").map((digit, index) => (
                  <input
                    key={index}
                    id={`otp-${index}`}
                    className="otp-box"
                    type="text"
                    maxLength="1"
                    value={digit.trim()}
                    onChange={(e) =>
                      handleOtpChange(index, e.target.value)
                    }
                  />
                ))}
              </div>

              <button
                className="continue-btn active"
                onClick={() => {
                  alert("OTP Verified Successfully!");
                  setIsOtpPage(false);
                  setIsSignup(false);
                }}
              >
                Verify OTP
              </button>
            </>
          ) : isSignup ? (
            /* ================= SIGNUP PAGE ================= */
            <>
              <h2 style={{ textAlign: "center", marginBottom: "10px" }}>
                Create Account
              </h2>

              <button className="social-btn">
                <FaGoogle /> Continue with Google
              </button>

              <button className="social-btn">
                <FaMicrosoft /> Continue with Outlook
              </button>

              <input
                type="email"
                placeholder="Enter Email"
                value={signupData.email}
                onChange={(e) =>
                  setSignupData({ ...signupData, email: e.target.value })
                }
              />

              <input
                type="text"
                placeholder="Enter Phone Number"
                value={signupData.phone}
                onChange={(e) =>
                  setSignupData({ ...signupData, phone: e.target.value })
                }
              />

              <input
                type="password"
                placeholder="Create Password (Optional)"
                value={signupData.password}
                onChange={(e) =>
                  setSignupData({
                    ...signupData,
                    password: e.target.value
                  })
                }
              />

              <button
                className={`continue-btn ${
                  isContinueEnabled ? "active" : ""
                }`}
                disabled={!isContinueEnabled}
                onClick={() => setIsOtpPage(true)}
              >
                Continue
              </button>

              <p
                style={{
                  textAlign: "center",
                  marginTop: "12px",
                  cursor: "pointer",
                  color: "blue"
                }}
                onClick={() => setIsSignup(false)}
              >
                Already have an account? Login
              </p>
            </>
          ) : (
            /* ================= LOGIN PAGE ================= */
            <>
              <button className="social-btn">
                <FaGoogle />
                Continue with Google
              </button>

              <button className="social-btn">
                <FaMicrosoft />
                Continue with Outlook
              </button>

              <label>Username</label>
              <input
                type="text"
                placeholder="Enter your Email or Phone no"
              />

              <span
                className="password-link"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide Password" : "Login via password"}
              </span>

              {showPassword && (
                <input type="password" placeholder="Enter password" />
              )}

              <button className="otp-btn">Continue with OTP</button>
              <button className="continue-btn">Continue</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Login;
