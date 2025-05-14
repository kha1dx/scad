import React, { useState, useEffect } from "react";
import { useNotifications } from "../../../contexts/NotificationContext";

const InternEvaluation = ({
  student,
  onClose,
  onSave,
  existingEvaluation = null,
}) => {
  const { addNotification } = useNotifications();
  const [evaluation, setEvaluation] = useState({
    technical: existingEvaluation?.technical || 75,
    communication: existingEvaluation?.communication || 75,
    problemSolving: existingEvaluation?.problemSolving || 75,
    teamwork: existingEvaluation?.teamwork || 75,
    overall: existingEvaluation?.overall || 75,
    strengths: existingEvaluation?.strengths || "",
    improvements: existingEvaluation?.improvements || "",
    comments: existingEvaluation?.comments || "",
  });

  // Calculate overall score whenever individual scores change
  useEffect(() => {
    const { technical, communication, problemSolving, teamwork } = evaluation;
    const overallScore = Math.round(
      (technical + communication + problemSolving + teamwork) / 4
    );
    setEvaluation((prev) => ({ ...prev, overall: overallScore }));
  }, [
    evaluation,
    evaluation.technical,
    evaluation.communication,
    evaluation.problemSolving,
    evaluation.teamwork,
  ]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    const numValue =
      name !== "strengths" && name !== "improvements" && name !== "comments"
        ? Math.min(100, Math.max(0, parseInt(value) || 0))
        : value;

    setEvaluation({
      ...evaluation,
      [name]: numValue,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onSave(evaluation);
    addNotification({
      title: "Evaluation Saved",
      message: `Evaluation for ${student.studentName} has been saved successfully.`,
      type: "success",
    });
  };

  const getScoreClass = (score) => {
    if (score >= 90) return "excellent";
    if (score >= 75) return "good";
    if (score >= 60) return "average";
    return "needs-improvement";
  };

  return (
    <div className="container">
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "1rem",
        }}
      >
        <h2>Student Evaluation: {student.studentName}</h2>
        <button
          onClick={onClose}
          style={{
            backgroundColor: "transparent",
            color: "var(--text-primary)",
            fontSize: "1.5rem",
            padding: "0.25rem 0.5rem",
            border: "none",
            cursor: "pointer",
          }}
        >
          &times;
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="card" style={{ marginBottom: "1rem" }}>
          <h3>Performance Ratings</h3>
          <p>
            Rate the intern's performance on a scale of 0-100 for each category.
          </p>

          <div style={{ marginBottom: "1rem" }}>
            <label htmlFor="technical">Technical Skills:</label>
            <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
              <input
                type="range"
                id="technical"
                name="technical"
                min="0"
                max="100"
                value={evaluation.technical}
                onChange={handleInputChange}
                style={{ flex: "1" }}
              />
              <input
                type="number"
                name="technical"
                min="0"
                max="100"
                value={evaluation.technical}
                onChange={handleInputChange}
                style={{ width: "60px" }}
              />
              <span className={getScoreClass(evaluation.technical)}>
                {evaluation.technical}/100
              </span>
            </div>
          </div>

          <div style={{ marginBottom: "1rem" }}>
            <label htmlFor="communication">Communication:</label>
            <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
              <input
                type="range"
                id="communication"
                name="communication"
                min="0"
                max="100"
                value={evaluation.communication}
                onChange={handleInputChange}
                style={{ flex: "1" }}
              />
              <input
                type="number"
                name="communication"
                min="0"
                max="100"
                value={evaluation.communication}
                onChange={handleInputChange}
                style={{ width: "60px" }}
              />
              <span className={getScoreClass(evaluation.communication)}>
                {evaluation.communication}/100
              </span>
            </div>
          </div>

          <div style={{ marginBottom: "1rem" }}>
            <label htmlFor="problemSolving">Problem Solving:</label>
            <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
              <input
                type="range"
                id="problemSolving"
                name="problemSolving"
                min="0"
                max="100"
                value={evaluation.problemSolving}
                onChange={handleInputChange}
                style={{ flex: "1" }}
              />
              <input
                type="number"
                name="problemSolving"
                min="0"
                max="100"
                value={evaluation.problemSolving}
                onChange={handleInputChange}
                style={{ width: "60px" }}
              />
              <span className={getScoreClass(evaluation.problemSolving)}>
                {evaluation.problemSolving}/100
              </span>
            </div>
          </div>

          <div style={{ marginBottom: "1rem" }}>
            <label htmlFor="teamwork">Teamwork:</label>
            <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
              <input
                type="range"
                id="teamwork"
                name="teamwork"
                min="0"
                max="100"
                value={evaluation.teamwork}
                onChange={handleInputChange}
                style={{ flex: "1" }}
              />
              <input
                type="number"
                name="teamwork"
                min="0"
                max="100"
                value={evaluation.teamwork}
                onChange={handleInputChange}
                style={{ width: "60px" }}
              />
              <span className={getScoreClass(evaluation.teamwork)}>
                {evaluation.teamwork}/100
              </span>
            </div>
          </div>

          <div style={{ marginTop: "1.5rem" }}>
            <h4>Overall Score</h4>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "1.25rem",
                fontWeight: "bold",
                padding: "1rem",
                backgroundColor: "var(--light-color)",
                borderRadius: "8px",
              }}
            >
              <span className={getScoreClass(evaluation.overall)}>
                {evaluation.overall}/100
              </span>
            </div>
            <p
              style={{
                textAlign: "center",
                fontSize: "0.875rem",
                color: "var(--text-secondary)",
              }}
            >
              Overall score is calculated as the average of the four categories
              above.
            </p>
          </div>
        </div>

        <div className="card" style={{ marginBottom: "1rem" }}>
          <h3>Qualitative Feedback</h3>

          <div style={{ marginBottom: "1rem" }}>
            <label htmlFor="strengths">Strengths:</label>
            <textarea
              id="strengths"
              name="strengths"
              rows="3"
              value={evaluation.strengths}
              onChange={handleInputChange}
              placeholder="What were the intern's key strengths?"
            ></textarea>
          </div>

          <div style={{ marginBottom: "1rem" }}>
            <label htmlFor="improvements">Areas for Improvement:</label>
            <textarea
              id="improvements"
              name="improvements"
              rows="3"
              value={evaluation.improvements}
              onChange={handleInputChange}
              placeholder="What areas could the intern improve upon?"
            ></textarea>
          </div>

          <div style={{ marginBottom: "1rem" }}>
            <label htmlFor="comments">Additional Comments:</label>
            <textarea
              id="comments"
              name="comments"
              rows="3"
              value={evaluation.comments}
              onChange={handleInputChange}
              placeholder="Any additional comments or feedback for the intern"
            ></textarea>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: "1rem",
          }}
        >
          <button
            type="button"
            onClick={onClose}
            className="btn-secondary"
            style={{ flex: 1 }}
          >
            Cancel
          </button>
          <button type="submit" className="btn-primary" style={{ flex: 1 }}>
            Save Evaluation
          </button>
        </div>
      </form>
    </div>
  );
};

export default InternEvaluation;
