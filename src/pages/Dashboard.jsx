
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/client.js";
import ScoreBadge from "../components/ScoreBadge.jsx";

export default function Dashboard() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function load() {
    try {
      setLoading(true);
      setError("");
      const { data } = await api.get("/analysis");
      setItems(data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load your analyses. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function remove(id) {
    if (!window.confirm("Are you sure you want to delete this analysis?")) {
      return;
    }

    try {
      await api.delete(`/analysis/${id}`);
      setItems((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Could not delete this analysis. Please try again."
      );
    }
  }

  return (
    <section className="dashboard-page">
      <div className="dashboard-hero">
        <div className="dashboard-hero-content">
          <span className="dashboard-eyebrow">
            ✦ YOUR PERSONAL WORKSPACE
          </span>

          <h1>
            Resume Analysis
            <span className="gradient-text"> Dashboard</span>
          </h1>

          <p>
            Track your resume performance, review AI insights, and improve
            your chances of getting hired.
          </p>

          <Link to="/analyze" className="btn btn-primary dashboard-cta">
            ✦ Analyze New Resume
          </Link>
        </div>

        <div className="dashboard-hero-art">
          <div className="hero-art-circle">
            <div className="hero-document">
              <div className="document-icon">📄</div>
              <div className="document-line long"></div>
              <div className="document-line"></div>
              <div className="document-line short"></div>
              <div className="document-score">AI</div>
            </div>
            <div className="hero-sparkle sparkle-one">✦</div>
            <div className="hero-sparkle sparkle-two">✧</div>
          </div>
        </div>
      </div>

      <div className="dashboard-section-head">
        <div>
          <span className="section-kicker">OVERVIEW</span>
          <h2>Your Analysis History</h2>
          <p>All your previously analyzed resumes in one place.</p>
        </div>

        <div className="analysis-count">
          <span className="count-number">{items.length}</span>
          <span className="count-label">Total Reports</span>
        </div>
      </div>

      {loading ? (
        <div className="dashboard-state card">
          <div className="loading-spinner"></div>
          <h3>Loading your reports...</h3>
          <p className="muted">Getting your analysis history ready.</p>
        </div>
      ) : error ? (
        <div className="dashboard-state card">
          <div className="state-icon">⚠️</div>
          <h3>Something went wrong</h3>
          <p className="muted">{error}</p>
          <button className="btn btn-primary" onClick={load}>
            Try Again
          </button>
        </div>
      ) : items.length === 0 ? (
        <div className="dashboard-empty card">
          <div className="empty-illustration">📑</div>
          <h2>Your journey starts here!</h2>
          <p>
            You haven't analyzed any resumes yet. Upload your first resume
            and get AI-powered feedback, scores, and improvement suggestions.
          </p>
          <Link to="/analyze" className="btn btn-primary">
            Analyze Your First Resume →
          </Link>
        </div>
      ) : (
        <div className="dashboard-grid">
          {items.map((it) => (
            <article key={it._id} className="card analysis-card">
              <div className="analysis-card-top">
                <span className="report-label">
                  <span className="report-dot"></span>
                  AI ANALYSIS REPORT
                </span>

                <button
                  className="icon-btn dashboard-delete"
                  title="Delete analysis"
                  aria-label="Delete analysis"
                  onClick={() => remove(it._id)}
                >
                  ✕
                </button>
              </div>

              <div className="analysis-score-area">
                <ScoreBadge value={it.scores?.overallHiringPotential} />
                <span className="score-caption">Overall Hiring Potential</span>
              </div>

              <h3>{it.jobTitle || "Untitled role"}</h3>

              <p className="analysis-filename">
                <span>📎</span> {it.fileName || "Resume file"}
              </p>

              <p className="analysis-date">
                <span>◷</span>{" "}
                {it.createdAt
                  ? new Date(it.createdAt).toLocaleString()
                  : "Date unavailable"}
              </p>

              <Link
                to={`/analysis/${it._id}`}
                className="btn btn-ghost btn-sm report-link"
              >
                View Full Report <span>→</span>
              </Link>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
