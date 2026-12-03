
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await register(form.name, form.email, form.password);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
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

        <span className="auth-eyebrow">GET STARTED FOR FREE</span>

        <h1>Create your account</h1>

        <p className="auth-description">
          Join ResumeAI and discover how to make your resume
          stand out to recruiters.
        </p>

        {error && (
          <div className="alert alert-error">
            ⚠️ {error}
          </div>
        )}

        <form onSubmit={submit}>
          <div className="auth-form-group">
            <label htmlFor="registerName">Full Name</label>

            <div className="auth-input-wrap">
              <span className="auth-input-icon">👤</span>

              <input
                id="registerName"
                type="text"
                placeholder="Enter your full name"
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
                autoComplete="name"
                required
                disabled={loading}
              />
            </div>
          </div>

          <div className="auth-form-group">
            <label htmlFor="registerEmail">Email Address</label>

            <div className="auth-input-wrap">
              <span className="auth-input-icon">✉</span>

              <input
                id="registerEmail"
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
            <label htmlFor="registerPassword">
              Password <span className="optional-text">(Minimum 6 characters)</span>
            </label>

            <div className="auth-input-wrap">
              <span className="auth-input-icon">🔒</span>

              <input
                id="registerPassword"
                type={showPassword ? "text" : "password"}
                placeholder="Create a password"
                minLength={6}
                value={form.password}
                onChange={(e) =>
                  setForm({ ...form, password: e.target.value })
                }
                autoComplete="new-password"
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
                Creating Account...
              </>
            ) : (
              <>Create Account <span>→</span></>
            )}
          </button>
        </form>

        <div className="auth-divider">
          <span></span>
          <small>ALREADY A MEMBER?</small>
          <span></span>
        </div>

        <p className="auth-switch">
          Already have an account?
          <Link to="/login"> Sign in</Link>
        </p>

        <div className="auth-security-note">
          <span>🔐</span> Your account and data stay protected
        </div>
      </div>
    </section>
  );
}
