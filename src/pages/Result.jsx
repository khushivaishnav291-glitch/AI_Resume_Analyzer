
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api/client.js";
import ReportView from "../components/ReportView.jsx";

export default function Result() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function loadReport() {
      setLoading(true);
      setError("");

      try {
        const res = await api.get(`/analysis/${id}`);
        if (active) setData(res.data);
      } catch (err) {
        if (active) {
          setError(
            err.response?.data?.message || "Could not load report"
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadReport();

    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="result-state card">
        <div className="loading-spinner"></div>
        <h3>Preparing Your Report...</h3>
        <p className="muted">Please wait while we load your AI insights.</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="result-state card">
        <div className="state-icon">⚠️</div>
        <h3>Unable to Load Report</h3>
        <p className="muted">{error}</p>
        <Link to="/" className="btn btn-primary">
          ← Back to Dashboard
        </Link>
      </div>
    );
  }

  if (!data) return null;

  return (
    <section className="result-page">
      <div className="result-topbar">
        <Link to="/" className="result-back-link">
          <span>←</span> Back to Dashboard
        </Link>

        <button
          className="btn btn-ghost result-print-btn"
          onClick={() => window.print()}
        >
          🖨 Print / Save PDF
        </button>
      </div>

      <div className="result-hero">
        <div className="result-hero-content">
          <span className="result-eyebrow">
            ✦ AI GENERATED REPORT
          </span>

          <h1>{data.jobTitle || "Resume Analysis"}</h1>

          <p>
            Review your resume insights, understand your strengths,
            and discover opportunities to improve.
          </p>

          <div className="result-file-info">
            <span>📄</span>
            {data.fileName || "Resume analysis"}
          </div>
        </div>

        <div className="result-hero-icon">📊</div>
      </div>

      <div className="result-report-heading">
        <div>
          <span className="section-kicker">YOUR RESULTS</span>
          <h2>Analysis Report</h2>
          <p>Detailed feedback and recommendations for your resume.</p>
        </div>
      </div>

      <div className="result-report-content">
        <ReportView report={data.report} />
      </div>
    </section>
  );
}
