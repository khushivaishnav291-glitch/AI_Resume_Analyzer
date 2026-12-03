
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/client.js";

export default function Analyze() {
  const navigate = useNavigate();

  const [mode, setMode] = useState("file");
  const [file, setFile] = useState(null);
  const [resumeText, setResumeText] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setError("");

    if (!jobDescription.trim()) {
      return setError("Job description is required.");
    }

    if (mode === "file" && !file) {
      return setError("Please choose a resume file.");
    }

    if (mode === "paste" && resumeText.trim().length < 50) {
      return setError("Please paste your full resume text.");
    }

    setLoading(true);

    try {
      const fd = new FormData();
      fd.append("jobTitle", jobTitle);
      fd.append("jobDescription", jobDescription);

      if (mode === "file") {
        fd.append("resume", file);
      } else {
        fd.append("resumeText", resumeText);
      }

      const { data } = await api.post("/analysis", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      navigate(`/analysis/${data._id}`);
    } catch (err) {
      if (!err.response) {
        setError(
          "Cannot reach the backend. Keep the server running with npm.cmd run dev in the server folder."
        );
      } else {
        setError(
          err.response?.data?.message ||
          `Analysis failed with status ${err.response.status}.`
        );
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="analyze-page">
      <div className="analyze-heading">
        <span className="section-kicker">✦ AI POWERED TOOL</span>
        <h1>Analyze Your Resume</h1>
        <p>
          Discover how well your resume matches a job description.
          Get detailed ATS insights and actionable AI suggestions.
        </p>
      </div>

      <div className="analyze-layout">
        <div className="card analyze-card">
          <div className="analyze-card-heading">
            <div className="analyze-heading-icon">📄</div>
            <div>
              <h2>Resume Details</h2>
              <p>Provide your resume and target job information.</p>
            </div>
          </div>

          {error && (
            <div className="alert alert-error">
              <span>⚠️</span> {error}
            </div>
          )}

          <form onSubmit={submit}>
            <div className="form-section">
              <label htmlFor="jobTitle">
                Target Job Title <span className="optional-text">(Optional)</span>
              </label>
              <input
                id="jobTitle"
                value={jobTitle}
                placeholder="e.g. Software Developer"
                onChange={(e) => setJobTitle(e.target.value)}
                disabled={loading}
              />
            </div>

            <div className="form-section">
              <label>Choose Resume Input Method</label>

              <div className="tabs analyze-tabs">
                <button
                  type="button"
                  className={mode === "file" ? "tab active" : "tab"}
                  onClick={() => setMode("file")}
                  disabled={loading}
                >
                  <span>📁</span> Upload File
                </button>

                <button
                  type="button"
                  className={mode === "paste" ? "tab active" : "tab"}
                  onClick={() => setMode("paste")}
                  disabled={loading}
                >
                  <span>📝</span> Paste Text
                </button>
              </div>
            </div>

            {mode === "file" ? (
              <div className="form-section">
                <label>Upload Your Resume</label>

                <label className="resume-upload-box" htmlFor="resumeFile">
                  <span className="upload-icon">☁️</span>
                  <strong>
                    {file ? file.name : "Click to upload your resume"}
                  </strong>
                  <span>
                    {file
                      ? "File selected successfully"
                      : "Supported formats: PDF and DOCX · Maximum 5 MB"}
                  </span>
                  <span className="upload-browse">
                    {file ? "Choose another file" : "Browse Files"}
                  </span>
                </label>

                <input
                  id="resumeFile"
                  className="file-input-hidden"
                  type="file"
                  accept=".pdf,.docx"
                  disabled={loading}
                  onChange={(e) => setFile(e.target.files?.[0] || null)}
                />
              </div>
            ) : (
              <div className="form-section">
                <label htmlFor="resumeText">Paste Your Resume</label>
                <textarea
                  id="resumeText"
                  rows={9}
                  value={resumeText}
                  placeholder="Paste your complete resume text here..."
                  onChange={(e) => setResumeText(e.target.value)}
                  disabled={loading}
                />
                <div className="field-hint">
                  Minimum 50 characters required.
                </div>
              </div>
            )}

            <div className="form-section">
              <label htmlFor="jobDescription">
                Job Description <span className="required-star">*</span>
              </label>
              <textarea
                id="jobDescription"
                rows={9}
                value={jobDescription}
                placeholder="Paste the complete job description here. Include responsibilities, required skills, qualifications, and experience..."
                onChange={(e) => setJobDescription(e.target.value)}
                disabled={loading}
              />
              <div className="field-hint">
                Add the full job description for more useful matching insights.
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-block analyze-submit"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="button-spinner"></span>
                  Analyzing Your Resume...
                </>
              ) : (
                <>✦ Analyze My Resume <span>→</span></>
              )}
            </button>

            <p className="analyze-footer-note">
              ✨ Your AI-powered report will be generated after analysis.
            </p>
          </form>
        </div>

        <aside className="analyze-sidebar">
          <div className="card analyze-info-card">
            <div className="info-card-icon">🤖</div>
            <h3>What You'll Get</h3>
            <p>Your resume will be evaluated with AI-powered insights.</p>

            <div className="info-feature">
              <span>✓</span>
              <div>
                <strong>ATS Compatibility</strong>
                <small>Understand your resume's ATS readiness.</small>
              </div>
            </div>

            <div className="info-feature">
              <span>✓</span>
              <div>
                <strong>Skill Matching</strong>
                <small>Compare your skills with job requirements.</small>
              </div>
            </div>

            <div className="info-feature">
              <span>✓</span>
              <div>
                <strong>Resume Feedback</strong>
                <small>Find strengths and areas to improve.</small>
              </div>
            </div>

            <div className="info-feature">
              <span>✓</span>
              <div>
                <strong>Improvement Suggestions</strong>
                <small>Get recommendations to improve your resume.</small>
              </div>
            </div>
          </div>

          <div className="analyze-tip-card">
            <span>💡</span>
            <div>
              <strong>Pro Tip</strong>
              <p>
                Use the complete job description instead of only the job
                title to get more meaningful matching results.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
