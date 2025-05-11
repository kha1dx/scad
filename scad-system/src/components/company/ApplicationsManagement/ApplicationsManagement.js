import React, { useState, useEffect } from 'react';
import { useNotifications } from '../../../contexts/NotificationContext';
import { PageHeader, PageTitle } from '../../../styles/components';
import { applicationStatus } from '../../../data/mock/studentInternships';

// Mock data for applications
const mockApplications = [
  {
    id: 1,
    jobId: 1,
    jobTitle: "Frontend Developer Intern",
    studentName: "John Doe",
    studentEmail: "john.doe@example.com",
    studentPhone: "555-123-4567",
    studentMajor: "Computer Science",
    studentGPA: 3.8,
    appliedDate: "2025-05-01",
    status: "pending",
    resumeUrl: "#",
    coverLetterUrl: "#",
  },
  {
    id: 2,
    jobId: 1,
    jobTitle: "Frontend Developer Intern",
    studentName: "Jane Smith",
    studentEmail: "jane.smith@example.com",
    studentPhone: "555-987-6543",
    studentMajor: "Computer Engineering",
    studentGPA: 3.9,
    appliedDate: "2025-05-02",
    status: "reviewing",
    resumeUrl: "#",
    coverLetterUrl: "#",
  },
  {
    id: 3,
    jobId: 2,
    jobTitle: "Backend Developer Intern",
    studentName: "Michael Johnson",
    studentEmail: "michael.johnson@example.com",
    studentPhone: "555-456-7890",
    studentMajor: "Computer Science",
    studentGPA: 3.7,
    appliedDate: "2025-05-03",
    status: "pending",
    resumeUrl: "#",
    coverLetterUrl: "#",
  },
  {
    id: 4,
    jobId: 3,
    jobTitle: "UI/UX Design Intern",
    studentName: "Sarah Wilson",
    studentEmail: "sarah.wilson@example.com",
    studentPhone: "555-222-3333",
    studentMajor: "Design",
    studentGPA: 3.85,
    appliedDate: "2025-03-15",
    startDate: "2025-04-01",
    endDate: "2025-07-01",
    status: "current intern",
    resumeUrl: "#",
    coverLetterUrl: "#",
  },
  {
    id: 5,
    jobId: 2,
    jobTitle: "Backend Developer Intern",
    studentName: "David Lee",
    studentEmail: "david.lee@example.com",
    studentPhone: "555-444-5555",
    studentMajor: "Computer Science",
    studentGPA: 3.92,
    appliedDate: "2025-02-10",
    startDate: "2025-03-01",
    endDate: "2025-06-01",
    status: "current intern",
    resumeUrl: "#",
    coverLetterUrl: "#",
  },
  {
    id: 6,
    jobId: 1,
    jobTitle: "Frontend Developer Intern",
    studentName: "Jessica Martinez",
    studentEmail: "jessica.martinez@example.com",
    studentPhone: "555-666-7777",
    studentMajor: "Web Development",
    studentGPA: 3.7,
    appliedDate: "2025-01-05",
    startDate: "2025-01-15",
    endDate: "2025-04-15",
    status: "internship complete",
    resumeUrl: "#",
    coverLetterUrl: "#",
  },
];

const ApplicationsManagement = () => {
  const [applications, setApplications] = useState(applicationStatus);
  const [filteredApplications, setFilteredApplications] =
    useState(applicationStatus);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [jobFilter, setJobFilter] = useState("");
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [showEvaluationForm, setShowEvaluationForm] = useState(false);
  const [evaluations, setEvaluations] = useState({});
  const { addNotification } = useNotifications();

  // Define unique job titles for filter
  const jobTitles = [...new Set(applications.map((app) => app.jobTitle))];

  // Update filtered applications when filters change
  useEffect(() => {
    let filtered = applications;

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(
        (app) =>
          app.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          app.studentEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
          app.studentMajor.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply status filter
    if (statusFilter) {
      filtered = filtered.filter((app) => app.status === statusFilter);
    }

    // Apply job filter
    if (jobFilter) {
      filtered = filtered.filter((app) => app.jobTitle === jobFilter);
    }

    setFilteredApplications(filtered);
  }, [applications, searchTerm, statusFilter, jobFilter]);

  // Simulate receiving a new application (this would normally come from API)
  const simulateNewApplication = () => {
    const newApplication = {
      id: Date.now(),
      jobId: 1,
      jobTitle: "Frontend Developer Intern",
      studentName: "Alex Brown",
      studentEmail: "alex.brown@example.com",
      studentPhone: "555-111-2222",
      studentMajor: "Information Technology",
      studentGPA: 3.6,
      appliedDate: new Date().toISOString().split("T")[0],
      status: "pending",
      resumeUrl: "#",
      coverLetterUrl: "#",
    };

    setApplications((prev) => [newApplication, ...prev]);

    // Create a notification for the new application
    addNotification({
      title: "New Application Received",
      message: `${newApplication.studentName} applied for the ${newApplication.jobTitle} position.`,
      type: "application",
    });
  };

  // Handle status changes
  const handleStatusChange = (appId, newStatus) => {
    setApplications((prev) =>
      prev.map((app) => {
        if (app.id === appId) {
          // If status is changed to "current intern", add start date
          if (
            newStatus === "current intern" &&
            app.status !== "current intern"
          ) {
            return {
              ...app,
              status: newStatus,
              startDate: new Date().toISOString().split("T")[0],
              endDate: new Date(new Date().setMonth(new Date().getMonth() + 3))
                .toISOString()
                .split("T")[0], // Default 3 months
            };
          }
          // If status is changed to "internship complete", ensure there's an end date
          else if (newStatus === "internship complete") {
            return {
              ...app,
              status: newStatus,
              endDate: app.endDate || new Date().toISOString().split("T")[0],
            };
          }
          return { ...app, status: newStatus };
        }
        return app;
      })
    );

    const application = applications.find((app) => app.id === appId);

    // Add notification for status change
    addNotification({
      title: "Application Status Updated",
      message: `${application.studentName}'s application for ${application.jobTitle} was changed to ${newStatus}.`,
      type: "status",
    });
  };

  // Handle saving evaluation
  const handleSaveEvaluation = (evaluation) => {
    // In a real application, this would be an API call
    setEvaluations({
      ...evaluations,
      [selectedApplication.id]: evaluation,
    });

    setShowEvaluationForm(false);

    // Show notification
    addNotification({
      title: "Evaluation Saved",
      message: `Evaluation for ${selectedApplication.studentName} has been saved successfully.`,
      type: "success",
    });
  };

  // Handle deleting evaluation
  const handleDeleteEvaluation = (applicationId) => {
    // Create a copy of evaluations
    const newEvaluations = { ...evaluations };
    // Delete the evaluation for this application
    delete newEvaluations[applicationId];
    // Update state
    setEvaluations(newEvaluations);

    // Show notification
    const application = applications.find((app) => app.id === applicationId);
    addNotification({
      title: "Evaluation Deleted",
      message: `Evaluation for ${application.studentName} has been deleted.`,
      type: "warning",
    });
  };

  // View application details
  const viewApplicationDetails = (application) => {
    setSelectedApplication(application);
  };

  // Get status display text and color based on status
  const getStatusDisplay = (status) => {
    switch (status) {
      case "pending":
        return { text: "Pending", color: "var(--warning-color)" };
      case "reviewing":
        return { text: "Reviewing", color: "var(--info-color)" };
      case "interview":
        return { text: "Interview", color: "var(--success-light-color)" };
      case "accepted":
        return { text: "Accepted", color: "var(--success-color)" };
      case "rejected":
        return { text: "Rejected", color: "var(--danger-color)" };
      case "current intern":
        return { text: "Current Intern", color: "#2e7d32" };
      case "internship complete":
        return { text: "Internship Complete", color: "#9e9e9e" };
      default:
        return {
          text: status.charAt(0).toUpperCase() + status.slice(1),
          color: "var(--primary-color)",
        };
    }
  };

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <PageHeader>
          <PageTitle>Applications Management</PageTitle>
        </PageHeader>
        <button onClick={simulateNewApplication} style={{ padding: '0.5rem 1rem' }}>
          Simulate New Application
        </button>
      </div>

      {/* Filters */}
      <div className="card" style={{ marginBottom: "2rem" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: "1rem",
          }}
        >
          <div>
            <label htmlFor="search">Search</label>
            <input
              type="text"
              id="search"
              placeholder="Search by name, email, or major"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="status">Filter by Status</label>
            <select
              id="status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="reviewing">Reviewing</option>
              <option value="interview">Interview</option>
              <option value="accepted">Accepted</option>
              <option value="rejected">Rejected</option>
              <option value="current intern">Current Intern</option>
              <option value="internship complete">Internship Complete</option>
            </select>
          </div>

          <div>
            <label htmlFor="job">Filter by Job</label>
            <select
              id="job"
              value={jobFilter}
              onChange={(e) => setJobFilter(e.target.value)}
            >
              <option value="">All Jobs</option>
              {jobTitles.map((title, index) => (
                <option key={index} value={title}>
                  {title}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div style={{ marginTop: "1rem", textAlign: "center" }}>
          <button
            onClick={() => {
              setSearchTerm("");
              setStatusFilter("");
              setJobFilter("");
            }}
          >
            Clear Filters
          </button>
        </div>
      </div>

      {/* Applications List */}
      <div style={{ marginBottom: "2rem" }}>
        {filteredApplications.length === 0 ? (
          <div className="card text-center">
            <p>No applications match your search criteria.</p>
          </div>
        ) : (
          filteredApplications.map((application) => (
            <div
              key={application.id}
              className="card"
              style={{ marginBottom: "1rem" }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                }}
              >
                <div>
                  <h3 style={{ marginBottom: "0.5rem" }}>
                    {application.studentName}
                  </h3>
                  <div
                    style={{
                      display: "flex",
                      gap: "1rem",
                      flexWrap: "wrap",
                      marginBottom: "0.5rem",
                    }}
                  >
                    <span>
                      <strong>Applied for:</strong> {application.jobTitle}
                    </span>
                    <span>
                      <strong>Date:</strong> {application.appliedDate}
                    </span>
                    <span>
                      <strong>Major:</strong> {application.studentMajor}
                    </span>
                    <span>
                      <strong>GPA:</strong> {application.studentGPA}
                    </span>
                  </div>
                  {(application.status === "current intern" ||
                    application.status === "internship complete") && (
                    <div style={{ marginBottom: "0.5rem" }}>
                      <span>
                        <strong>Start Date:</strong> {application.startDate}
                      </span>
                      {application.endDate && (
                        <span style={{ marginLeft: "1rem" }}>
                          <strong>End Date:</strong> {application.endDate}
                        </span>
                      )}
                    </div>
                  )}
                  <div style={{ marginBottom: "0.5rem" }}>
                    <span>
                      <strong>Email:</strong> {application.studentEmail}
                    </span>
                    <br />
                    <span>
                      <strong>Phone:</strong> {application.studentPhone}
                    </span>
                  </div>
                  <div style={{ display: "flex", gap: "0.5rem" }}>
                    <a href={application.resumeUrl} className="btn-small">
                      View Resume
                    </a>
                    <a href={application.coverLetterUrl} className="btn-small">
                      View Cover Letter
                    </a>
                  </div>
                </div>
                <div>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "0.5rem",
                      alignItems: "flex-end",
                    }}
                  >
                    <span
                      style={{
                        padding: "0.25rem 0.5rem",
                        borderRadius: "9999px",
                        fontSize: "0.75rem",
                        backgroundColor: getStatusDisplay(application.status)
                          .color,
                        color: "white",
                      }}
                    >
                      {getStatusDisplay(application.status).text}
                    </span>
                    <select
                      value={application.status}
                      onChange={(e) =>
                        handleStatusChange(application.id, e.target.value)
                      }
                      style={{ marginBottom: "0.5rem" }}
                    >
                      <option value="pending">Pending</option>
                      <option value="reviewing">Reviewing</option>
                      <option value="interview">Interview</option>
                      <option value="accepted">Accepted</option>
                      <option value="rejected">Rejected</option>
                      <option value="current intern">Current Intern</option>
                      <option value="internship complete">
                        Internship Complete
                      </option>
                    </select>
                    <button
                      onClick={() => viewApplicationDetails(application)}
                      style={{
                        backgroundColor: "var(--primary-color)",
                        padding: "0.25rem 0.5rem",
                        fontSize: "0.875rem",
                      }}
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Application Details Modal */}
      {selectedApplication && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000,
          }}
        >
          <div
            style={{
              backgroundColor: "white",
              borderRadius: "8px",
              padding: "2rem",
              maxWidth: "800px",
              width: "90%",
              maxHeight: "90vh",
              overflow: "auto",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "1rem",
              }}
            >
              <h2>Application Details</h2>
              <button
                onClick={() => setSelectedApplication(null)}
                style={{
                  backgroundColor: "transparent",
                  color: "var(--text-primary)",
                  fontSize: "1.5rem",
                  padding: "0.25rem 0.5rem",
                }}
              >
                &times;
              </button>
            </div>

            <div className="card" style={{ marginBottom: "1rem" }}>
              <h3>Student Information</h3>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "1rem",
                }}
              >
                <div>
                  <p>
                    <strong>Name:</strong> {selectedApplication.studentName}
                  </p>
                  <p>
                    <strong>Email:</strong> {selectedApplication.studentEmail}
                  </p>
                  <p>
                    <strong>Phone:</strong> {selectedApplication.studentPhone}
                  </p>
                </div>
                <div>
                  <p>
                    <strong>Major:</strong> {selectedApplication.studentMajor}
                  </p>
                  <p>
                    <strong>GPA:</strong> {selectedApplication.studentGPA}
                  </p>
                  <p>
                    <strong>Applied on:</strong>{" "}
                    {selectedApplication.appliedDate}
                  </p>
                </div>
              </div>

              {(selectedApplication.status === "current intern" ||
                selectedApplication.status === "internship complete") && (
                <div style={{ marginTop: "1rem" }}>
                  <p>
                    <strong>Start Date:</strong>{" "}
                    {selectedApplication.startDate || "Not set"}
                  </p>
                  <p>
                    <strong>End Date:</strong>{" "}
                    {selectedApplication.endDate || "Not set"}
                  </p>
                </div>
              )}
            </div>

            <div className="card" style={{ marginBottom: "1rem" }}>
              <h3>Application Status</h3>
              <div style={{ marginBottom: "1rem" }}>
                <label htmlFor="applicationStatus">Current Status:</label>
                <select
                  id="applicationStatus"
                  value={selectedApplication.status}
                  onChange={(e) =>
                    handleStatusChange(selectedApplication.id, e.target.value)
                  }
                  style={{ marginBottom: "0.5rem" }}
                >
                  <option value="pending">Pending</option>
                  <option value="reviewing">Reviewing</option>
                  <option value="interview">Interview</option>
                  <option value="accepted">Accepted</option>
                  <option value="rejected">Rejected</option>
                  <option value="current intern">Current Intern</option>
                  <option value="internship complete">
                    Internship Complete
                  </option>
                </select>
              </div>
              <div style={{ display: "flex", gap: "1rem" }}>
                <a
                  href={selectedApplication.resumeUrl}
                  className="btn-primary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Resume
                </a>
                <a
                  href={selectedApplication.coverLetterUrl}
                  className="btn-primary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Cover Letter
                </a>
              </div>
            </div>

            {selectedApplication.status !== "internship complete" && (
              <div className="card">
                <h3>Appointment Scheduling</h3>
                <div style={{ marginBottom: "1rem" }}>
                  <label htmlFor="interviewDate">Interview Date:</label>
                  <input type="date" id="interviewDate" />
                </div>
                <div style={{ marginBottom: "1rem" }}>
                  <label htmlFor="interviewTime">Interview Time:</label>
                  <input type="time" id="interviewTime" />
                </div>
                <div style={{ marginBottom: "1rem" }}>
                  <label htmlFor="interviewNotes">Notes:</label>
                  <textarea
                    id="interviewNotes"
                    rows="3"
                    placeholder="Add notes about this interview"
                  ></textarea>
                </div>
                <button className="btn-primary">Schedule Interview</button>
              </div>
            )}

            {selectedApplication.status === "internship complete" && (
              <div className="card">
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <h3>Internship Evaluation</h3>
                  {!showEvaluationForm && (
                    <button
                      onClick={() => setShowEvaluationForm(true)}
                      className="btn-primary"
                      style={{
                        padding: "0.25rem 0.75rem",
                        fontSize: "0.875rem",
                      }}
                    >
                      {evaluations[selectedApplication.id]
                        ? "Edit Evaluation"
                        : "Create Evaluation"}
                    </button>
                  )}
                </div>

                {showEvaluationForm ? (
                  <InternEvaluation
                    student={selectedApplication}
                    onClose={() => setShowEvaluationForm(false)}
                    onSave={handleSaveEvaluation}
                    existingEvaluation={evaluations[selectedApplication.id]}
                  />
                ) : evaluations[selectedApplication.id] ? (
                  <div>
                    <div style={{ marginTop: "1rem", marginBottom: "1.5rem" }}>
                      <h4>Performance Ratings</h4>
                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns: "1fr 1fr",
                          gap: "1rem",
                          marginTop: "0.75rem",
                        }}
                      >
                        <div>
                          <p style={{ margin: "0 0 0.5rem 0" }}>
                            <strong>Technical Skills:</strong>{" "}
                            {evaluations[selectedApplication.id].technical}/100
                          </p>
                          <p style={{ margin: "0 0 0.5rem 0" }}>
                            <strong>Communication:</strong>{" "}
                            {evaluations[selectedApplication.id].communication}
                            /100
                          </p>
                        </div>
                        <div>
                          <p style={{ margin: "0 0 0.5rem 0" }}>
                            <strong>Problem Solving:</strong>{" "}
                            {evaluations[selectedApplication.id].problemSolving}
                            /100
                          </p>
                          <p style={{ margin: "0 0 0.5rem 0" }}>
                            <strong>Teamwork:</strong>{" "}
                            {evaluations[selectedApplication.id].teamwork}/100
                          </p>
                        </div>
                      </div>
                      <div
                        style={{
                          marginTop: "1rem",
                          padding: "0.75rem",
                          backgroundColor: "var(--light-color)",
                          borderRadius: "4px",
                          textAlign: "center",
                          fontWeight: "bold",
                        }}
                      >
                        <span>
                          Overall Score:{" "}
                          {evaluations[selectedApplication.id].overall}/100
                        </span>
                      </div>
                    </div>

                    {(evaluations[selectedApplication.id].strengths ||
                      evaluations[selectedApplication.id].improvements ||
                      evaluations[selectedApplication.id].comments) && (
                      <div style={{ marginBottom: "1.5rem" }}>
                        <h4>Feedback</h4>

                        {evaluations[selectedApplication.id].strengths && (
                          <div style={{ marginBottom: "0.75rem" }}>
                            <p
                              style={{
                                margin: "0 0 0.25rem 0",
                                fontWeight: "500",
                              }}
                            >
                              Strengths:
                            </p>
                            <p style={{ margin: "0", whiteSpace: "pre-line" }}>
                              {evaluations[selectedApplication.id].strengths}
                            </p>
                          </div>
                        )}

                        {evaluations[selectedApplication.id].improvements && (
                          <div style={{ marginBottom: "0.75rem" }}>
                            <p
                              style={{
                                margin: "0 0 0.25rem 0",
                                fontWeight: "500",
                              }}
                            >
                              Areas for Improvement:
                            </p>
                            <p style={{ margin: "0", whiteSpace: "pre-line" }}>
                              {evaluations[selectedApplication.id].improvements}
                            </p>
                          </div>
                        )}

                        {evaluations[selectedApplication.id].comments && (
                          <div>
                            <p
                              style={{
                                margin: "0 0 0.25rem 0",
                                fontWeight: "500",
                              }}
                            >
                              Additional Comments:
                            </p>
                            <p style={{ margin: "0", whiteSpace: "pre-line" }}>
                              {evaluations[selectedApplication.id].comments}
                            </p>
                          </div>
                        )}
                      </div>
                    )}

                    <div style={{ display: "flex", gap: "1rem" }}>
                      <button
                        onClick={() => setShowEvaluationForm(true)}
                        className="btn-primary"
                      >
                        Edit Evaluation
                      </button>
                      <button
                        onClick={() =>
                          handleDeleteEvaluation(selectedApplication.id)
                        }
                        className="btn-danger"
                      >
                        Delete Evaluation
                      </button>
                    </div>
                  </div>
                ) : (
                  <div style={{ padding: "1.5rem", textAlign: "center" }}>
                    <p style={{ marginBottom: "1rem" }}>
                      No evaluation has been created for this student yet.
                    </p>
                    <p
                      style={{
                        marginBottom: "1.5rem",
                        color: "var(--text-secondary)",
                      }}
                    >
                      Create an evaluation to provide feedback on the intern's
                      performance during their internship period.
                    </p>
                    <button
                      onClick={() => setShowEvaluationForm(true)}
                      className="btn-primary"
                    >
                      Create Evaluation
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ApplicationsManagement;
