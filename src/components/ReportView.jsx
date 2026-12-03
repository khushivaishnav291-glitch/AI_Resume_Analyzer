
import ScoreBar from "./ScoreBar.jsx";

const List = ({ items }) =>
  Array.isArray(items) && items.length ? (
    <ul className="clean-list">
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  ) : (
    <p className="muted small">None identified.</p>
  );

const Field = ({ label, value }) =>
  value ? (
    <div className="report-field">
      <span className="report-field-label">{label}</span>
      <p>{value}</p>
    </div>
  ) : null;

const Section = ({ n, title, subtitle, children }) => (
  <section className="report-section card">
    <div className="report-section-heading">
      <span className="report-step">{n}</span>
      <div>
        <h2>{title}</h2>
        {subtitle && <p className="muted small">{subtitle}</p>}
      </div>
    </div>
    <div className="report-section-content">{children}</div>
  </section>
);

function pillClass(value) {
  const s = String(value || "").toLowerCase();

  if (["yes", "high"].includes(s)) return "pill pill-green";
  if (["medium", "mid"].includes(s)) return "pill pill-amber";
  if (["no", "low"].includes(s)) return "pill pill-red";

  return "pill";
}

function ReportView({ report }) {
  if (!report) return null;

  const {
    scores = {},
    executiveSummary = {},
    keywordAnalysis = {},
    skillsGap = {},
    experienceAnalysis = {},
    atsImprovements = {},
    recruiterReview = {},
    interviewPrep = {},
    resumeRewrite = {},
    finalReport = {},
  } = report;

  const scoreItems = [
    { label: "ATS Score", value: scores.ats },
    { label: "Skills Match", value: scores.skillsMatch },
    { label: "Experience Match", value: scores.experienceMatch },
    { label: "Education Match", value: scores.educationMatch },
    { label: "Keyword Optimization", value: scores.keywordOptimization },
    { label: "Overall Hiring Potential", value: scores.overallHiringPotential },
  ];

  return (
    <div className="report">

      {/* REPORT INTRO */}
      <div className="report-intro">
        <div>
          <span className="report-eyebrow">AI POWERED INSIGHTS</span>
          <h2>Your Resume Analysis</h2>
          <p>
            A detailed review of your resume with actionable recommendations
            to improve your job application.
          </p>
        </div>
        <div className="report-intro-icon">✦</div>
      </div>

      {/* STEP 1 */}
      <Section
        n="01"
        title="ATS Compatibility Scores"
        subtitle="Understand how well your resume matches the job requirements."
      >
        <div className="scores-grid">
          {scoreItems.map((item) => (
            <div className="report-score-card" key={item.label}>
              <ScoreBar label={item.label} value={item.value} />
            </div>
          ))}
        </div>
      </Section>

      {/* STEP 2 */}
      <Section
        n="02"
        title="Executive Summary"
        subtitle="A quick overview of your resume's strongest and weakest areas."
      >
        <div className="two-col">
          <div className="report-info-card">
            <h4>✦ Strengths</h4>
            <List items={executiveSummary.strengths} />
          </div>
          <div className="report-info-card">
            <h4>⚠ Weaknesses</h4>
            <List items={executiveSummary.weaknesses} />
          </div>
        </div>

        <Field
          label="Recruiter's first impression"
          value={executiveSummary.recruiterFirstImpression}
        />
        <Field
          label="Suitability for the role"
          value={executiveSummary.suitabilityForRole}
        />
      </Section>

      {/* STEP 3 */}
      <Section
        n="03"
        title="Keyword Analysis"
        subtitle="Check which important job keywords are present or missing."
      >
        {Array.isArray(keywordAnalysis.table) &&
          keywordAnalysis.table.length > 0 && (
            <div className="table-wrap report-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Required Keyword</th>
                    <th>Found</th>
                    <th>Importance</th>
                    <th>Recommendation</th>
                  </tr>
                </thead>
                <tbody>
                  {keywordAnalysis.table.map((row, index) => (
                    <tr key={index}>
                      <td><strong>{row.keyword}</strong></td>
                      <td>
                        <span className={pillClass(row.foundInResume)}>
                          {row.foundInResume}
                        </span>
                      </td>
                      <td>
                        <span className={pillClass(row.importance)}>
                          {row.importance}
                        </span>
                      </td>
                      <td>{row.recommendation}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

        <div className="two-col">
          <div className="report-info-card">
            <h4>Missing Keywords</h4>
            <List items={keywordAnalysis.missingKeywords} />

            <h4>Overused Keywords</h4>
            <List items={keywordAnalysis.overusedKeywords} />
          </div>

          <div className="report-info-card">
            <h4>Industry Keywords Missing</h4>
            <List items={keywordAnalysis.industryKeywordsMissing} />

            <h4>Technical Skills Missing</h4>
            <List items={keywordAnalysis.technicalSkillsMissing} />

            <h4>Soft Skills Missing</h4>
            <List items={keywordAnalysis.softSkillsMissing} />
          </div>
        </div>
      </Section>

      {/* STEP 4 */}
      <Section
        n="04"
        title="Skills Gap Analysis"
        subtitle="Discover the skills you have and the skills you need to develop."
      >
        <div className="two-col">
          <div className="report-info-card">
            <h4>✓ Matching Skills</h4>
            <List items={skillsGap.matchingSkills} />

            <h4>＋ Missing Skills</h4>
            <List items={skillsGap.missingSkills} />
          </div>

          <div className="report-info-card">
            <h4>Transferable Skills</h4>
            <List items={skillsGap.transferableSkills} />

            <h4>Skills to Highlight More</h4>
            <List items={skillsGap.skillsToHighlightMore} />
          </div>
        </div>
      </Section>

      {/* STEP 5 */}
      <Section
        n="05"
        title="Experience Analysis"
        subtitle="Review the quality and relevance of your professional experience."
      >
        <div className="two-col">
          <div>
            <Field label="Relevance" value={experienceAnalysis.relevance} />
            <Field
              label="Achievement orientation"
              value={experienceAnalysis.achievementOrientation}
            />
            <Field
              label="Quantifiable impact"
              value={experienceAnalysis.quantifiableImpact}
            />
            <Field
              label="Leadership evidence"
              value={experienceAnalysis.leadershipEvidence}
            />
          </div>

          <div>
            <Field
              label="Stakeholder management"
              value={experienceAnalysis.stakeholderManagement}
            />
            <Field
              label="Project experience"
              value={experienceAnalysis.projectExperience}
            />
            <Field
              label="Domain knowledge"
              value={experienceAnalysis.domainKnowledge}
            />
          </div>
        </div>

        {Array.isArray(experienceAnalysis.bulletRewrites) &&
          experienceAnalysis.bulletRewrites.length > 0 && (
            <div className="report-info-card">
              <h4>Weak Bullet → Stronger Rewrite</h4>

              {experienceAnalysis.bulletRewrites.map((item, index) => (
                <div className="rewrite" key={index}>
                  <p className="rewrite-before">
                    ✕ {item.original}
                  </p>
                  <p className="rewrite-after">
                    ✓ {item.improved}
                  </p>
                </div>
              ))}
            </div>
          )}
      </Section>

      {/* STEP 6 */}
      <Section
        n="06"
        title="ATS Improvement Recommendations"
        subtitle="Practical changes to make your resume more ATS-friendly."
      >
        <div className="two-col">
          <div>
            <Field label="Format" value={atsImprovements.format} />
            <Field
              label="Section ordering"
              value={atsImprovements.sectionOrdering}
            />
            <Field label="Headline" value={atsImprovements.headline} />
            <Field
              label="Professional summary"
              value={atsImprovements.professionalSummary}
            />
          </div>

          <div>
            <Field
              label="Work experience"
              value={atsImprovements.workExperience}
            />
            <Field
              label="Skills section"
              value={atsImprovements.skillsSection}
            />
            <Field
              label="Certifications"
              value={atsImprovements.certifications}
            />
            <Field label="Education" value={atsImprovements.education} />
          </div>
        </div>

        <div className="report-info-card">
          <h4>⚠ ATS Risks</h4>
          <List items={atsImprovements.atsRisks} />
        </div>
      </Section>

      {/* STEP 7 */}
      <Section
        n="07"
        title="Recruiter Review"
        subtitle="See how a recruiter may evaluate your application."
      >
        <div className="recruiter-grid">
          <div className="recruiter-item">
            <span>Would Shortlist?</span>
            <p>
              <span className={pillClass(recruiterReview.wouldShortlist)}>
                {recruiterReview.wouldShortlist || "Not available"}
              </span>
            </p>
          </div>

          <div className="recruiter-item">
            <span>Interview Probability</span>
            <p>
              <strong>
                {recruiterReview.interviewProbability ?? "N/A"}
                {recruiterReview.interviewProbability != null ? "%" : ""}
              </strong>
            </p>
          </div>

          <div className="recruiter-item">
            <span>Salary Level</span>
            <p>
              <strong>{recruiterReview.salaryLevel || "N/A"}</strong>
            </p>
          </div>
        </div>

        <Field
          label="Biggest concern"
          value={recruiterReview.biggestConcern}
        />
        <Field
          label="Strongest selling point"
          value={recruiterReview.strongestSellingPoint}
        />
      </Section>

      {/* STEP 8 */}
      <Section
        n="08"
        title="Interview Preparation"
        subtitle="Prepare for likely questions based on the target role."
      >
        <div className="report-info-card">
          <h4>Top 10 Likely Questions</h4>
          <List items={interviewPrep.likelyQuestions} />
        </div>

        <div className="two-col">
          <div className="report-info-card">
            <h4>Top 5 Technical Questions</h4>
            <List items={interviewPrep.technicalQuestions} />
          </div>

          <div className="report-info-card">
            <h4>Top 5 Behavioral Questions</h4>
            <List items={interviewPrep.behavioralQuestions} />
          </div>
        </div>

        <div className="report-info-card">
          <h4>Areas to Prepare</h4>
          <List items={interviewPrep.areasToPrepare} />
        </div>
      </Section>

      {/* STEP 9 */}
      <Section
        n="09"
        title="Resume Rewrite Recommendations"
        subtitle="Suggestions to make your resume content stronger and clearer."
      >
        <div className="report-info-card">
          <h4>Improved Professional Summary</h4>
          <p className="rewrite-after">
            {resumeRewrite.improvedProfessionalSummary || "No recommendation available."}
          </p>
        </div>

        <div className="two-col">
          <div className="report-info-card">
            <h4>Improved Skills Section</h4>
            <List items={resumeRewrite.improvedSkillsSection} />
          </div>

          <div className="report-info-card">
            <h4>Missing Sections to Add</h4>
            <List items={resumeRewrite.missingSectionsToAdd} />
          </div>
        </div>

        <div className="report-info-card">
          <h4>Improved Experience Bullets</h4>
          <List items={resumeRewrite.improvedExperienceBullets} />
        </div>
      </Section>

      {/* STEP 10 */}
      <Section
        n="10"
        title="Final Report"
        subtitle="Your overall result and the next steps to improve your resume."
      >
        <div className="final-score-card">
          <span>Overall ATS Score</span>
          <ScoreBar
            label="Final ATS Score"
            value={finalReport.overallAtsScore ?? scores.ats}
          />
        </div>

        <Field
          label="Hiring recommendation"
          value={finalReport.hiringRecommendation}
        />

        {Array.isArray(finalReport.priorityImprovements) &&
          finalReport.priorityImprovements.length > 0 && (
            <div className="report-info-card">
              <h4>Priority Improvements</h4>

              <div className="table-wrap report-table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Improvement</th>
                      <th>Priority</th>
                    </tr>
                  </thead>

                  <tbody>
                    {finalReport.priorityImprovements.map((item, index) => (
                      <tr key={index}>
                        <td>{item.item}</td>
                        <td>
                          <span className={pillClass(item.priority)}>
                            {item.priority}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

        <div className="report-info-card action-plan-card">
          <h4>✦ Your Action Plan</h4>
          <List items={finalReport.actionPlan} />
        </div>
      </Section>

      <div className="report-footer">
        <span>✦</span>
        <p>Analysis generated by AI Resume Analyzer</p>
      </div>

    </div>
  );
}

export default ReportView;
