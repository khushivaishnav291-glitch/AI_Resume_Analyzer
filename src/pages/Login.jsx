
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await login(form.email, form.password);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="auth-page">
      <div className="auth-decoration auth-decoration-one"></div>
      <div className="auth-decoration auth-decoration-two"></div>

      <div className="auth-card card modern-auth-card">
        <div className="auth-logo">✦</div>

        <span className="auth-eyebrow">WELCOME BACK</span>
        <h1>Sign in to ResumeAI</h1>
        <p className="auth-description">
          Continue your journey towards your dream career.
          Your resume insights are waiting for you.
        </p>

        {error && (
          <div className="alert alert-error">
            ⚠️ {error}
          </div>
        )}

        <form onSubmit={submit}>
          <div className="auth-form-group">
            <label htmlFor="loginEmail">Email Address</label>
            <div className="auth-input-wrap">
              <span className="auth-input-icon">✉</span>
              <input
                id="loginEmail"
                type="email"
                placeholder="Enter your email"
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
                autoComplete="email"
                required
                disabled={loading}
              />
            </div>
          </div>

          <div className="auth-form-group">
            <label htmlFor="loginPassword">Password</label>
            <div className="auth-input-wrap">
              <span className="auth-input-icon">🔒</span>
              <input
                id="loginPassword"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={form.password}
                onChange={(e) =>
                  setForm({ ...form, password: e.target.value })
                }
                autoComplete="current-password"
                required
                disabled={loading}
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-block auth-submit"
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="button-spinner"></span>
                Signing in...
              </>
            ) : (
              <>Sign In <span>→</span></>
            )}
          </button>
        </form>

        <div className="auth-divider">
          <span></span>
          <small>NEW TO RESUMEAI?</small>
          <span></span>
        </div>

        <p className="auth-switch">
          Don't have an account?
          <Link to="/register"> Create an account</Link>
        </p>

        <div className="auth-security-note">
          <span>🔐</span> Secure login to your personal workspace
        </div>
      </div>
    </section>
  );
}
