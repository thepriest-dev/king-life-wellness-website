
import React, { useState } from "react";
import "./StaffLogin.css";

type StaffLoginProps = {
  onBack: () => void;
};

export default function StaffLogin({ onBack }: StaffLoginProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMessage(
      "Staff authentication has not been connected yet. Your login details have not been submitted."
    );
  };

  return (
    <main className="staff-page">
      <div className="staff-shell">

        {/* LEFT BRAND PANEL */}
        <section className="staff-brand-panel">
          <div className="staff-brand-top">
            <button className="staff-logo" onClick={onBack}>
              <span className="staff-logo-mark">KLW</span>
            </button>

            <span className="staff-portal-label">STAFF PORTAL</span>
          </div>

          <div className="staff-brand-content">
            <span className="staff-overline">
              <span /> THE PEOPLE BEHIND THE CARE
            </span>

            <h1>
              Together, we make
              <br />
              <em>life better.</em>
            </h1>

            <p>
              Welcome to your King's Life Wellness workspace.
              A dedicated space for the people who make a
              difference every day.
            </p>

            <div className="staff-brand-points">
              <div>
                <span className="staff-point-icon">✳</span>
                <div>
                  <strong>One team. One purpose.</strong>
                  <small>Working together with compassion.</small>
                </div>
              </div>

              <div>
                <span className="staff-point-icon">♡</span>
                <div>
                  <strong>Care in everything we do.</strong>
                  <small>Making meaningful everyday impact.</small>
                </div>
              </div>
            </div>
          </div>

          <div className="staff-brand-footer">
            <span>COMPASSION · RELIABILITY · COMMUNITY</span>
            <span>© {new Date().getFullYear()} KLW</span>
          </div>

          <div className="staff-decoration staff-decoration-one" />
          <div className="staff-decoration staff-decoration-two" />
        </section>

        {/* RIGHT LOGIN PANEL */}
        <section className="staff-form-panel">
          <button className="staff-back-button" onClick={onBack}>
            <span>←</span> Back to website
          </button>

          <div className="staff-form-content">
            <div className="staff-form-heading">
              <div className="staff-lock-icon">
                <svg
                  width="27"
                  height="27"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="4" y="10" width="16" height="11" rx="2.5" />
                  <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                  <path d="M12 14v3" />
                </svg>
              </div>

              <span className="staff-form-eyebrow">
                YOUR WORKSPACE AWAITS
              </span>

              <h2>Welcome back</h2>

              <p>
                Sign in with your authorised staff credentials
                to continue.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="staff-login-form">
              <label htmlFor="staff-email">Work email address</label>

              <div className="staff-input-wrap">
                <span className="staff-input-icon">✉</span>
                <input
                  id="staff-email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setMessage("");
                  }}
                  autoComplete="username"
                  required
                />
              </div>

              <div className="staff-password-label">
                <label htmlFor="staff-password">Password</label>

                <button
                  type="button"
                  className="staff-forgot-button"
                  onClick={() =>
                    setMessage(
                      "Password recovery will be available when authentication is connected."
                    )
                  }
                >
                  Forgot password?
                </button>
              </div>

              <div className="staff-input-wrap">
                <span className="staff-input-icon">♧</span>
                <input
                  id="staff-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setMessage("");
                  }}
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className="staff-show-password"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>

              {message && (
                <div className="staff-message" role="status">
                  {message}
                </div>
              )}

              <button type="submit" className="staff-submit-button">
                Sign in to staff portal <span>→</span>
              </button>
            </form>

            <div className="staff-security-note">
              <span>♢</span>
              <p>
                This portal is intended for authorised KLW personnel only.
              </p>
            </div>

            <div className="staff-access-help">
              <p>Don't have staff access?</p>
              <span>
                Contact your KLW administrator for assistance.
              </span>
            </div>
          </div>

          <div className="staff-mobile-footer">
            © {new Date().getFullYear()} KLW. All rights reserved.
          </div>
        </section>

      </div>
    </main>
  );
}
