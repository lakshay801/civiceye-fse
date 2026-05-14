import React, { useEffect, useState } from "react";
import axios from "axios";
import API_BASE_URL from "../config/api";

const ISSUE_STATUSES = ["Not Addressed", "Assigned", "In Progress", "Resolved"];
const FILTERS = ["All", "Open", "Resolved"];

const getDisplayStatus = (status) => (status === "Pending" ? "Not Addressed" : status || "Not Addressed");
const getIssueLocation = (issue) => issue.address?.fullAddress || issue.location || "Location not provided";
const getSubmittedBy = (issue) => issue.user?.name || "Unknown user";
const getSubmittedAt = (issue) => {
  if (!issue.createdAt) {
    return "Date not available";
  }

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  }).format(new Date(issue.createdAt));
};
const getStatusClass = (status) => `issue-status-${status.toLowerCase().replace(/\s+/g, "-")}`;

export default function Dashboard({ isAdmin = false }) {
  const [issues, setIssues] = useState([]);
  const [updatingId, setUpdatingId] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");

  useEffect(() => {
    const fetchIssues = () => {
      axios
        .get(`${API_BASE_URL}/api/issues`)
        .then((res) => setIssues(res.data.data || []))
        .catch(() => setIssues([]));
    };

    fetchIssues();
    window.addEventListener("issue-created", fetchIssues);

    return () => window.removeEventListener("issue-created", fetchIssues);
  }, []);

  const handleStatusChange = async (issueId, status) => {
    const token = localStorage.getItem("token");

    try {
      setUpdatingId(issueId);
      const res = await axios.patch(
        `${API_BASE_URL}/api/admin/issue/${issueId}/status`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const updatedIssue = res.data.data;
      setIssues((currentIssues) =>
        currentIssues.map((issue) => (issue._id === issueId ? updatedIssue : issue))
      );
    } catch (error) {
      const message = error.response?.data?.message || "Failed to update issue status";
      alert(message);
    } finally {
      setUpdatingId("");
    }
  };

  const visibleIssues = issues.filter((issue) => {
    const status = getDisplayStatus(issue.status);

    if (activeFilter === "Open") {
      return status !== "Resolved";
    }

    if (activeFilter === "Resolved") {
      return status === "Resolved";
    }

    return true;
  });

  const openCount = issues.filter((issue) => getDisplayStatus(issue.status) !== "Resolved").length;
  const resolvedCount = issues.filter((issue) => getDisplayStatus(issue.status) === "Resolved").length;

  return (
    <section className="card issues-card">
      <div className="section-head">
        <div>
          <h3>{isAdmin ? "Reported Issues" : "All Issues"}</h3>
          <p className="muted dashboard-copy">
            {isAdmin
              ? "Monitor incoming complaints while you review newly registered users."
              : "Track public complaints that have already been submitted."}
          </p>
        </div>
        <span className="badge">{issues.length} total</span>
      </div>

      <div className="issue-insights" aria-label="Complaint summary">
        <div>
          <span>Open</span>
          <strong>{openCount}</strong>
        </div>
        <div>
          <span>Resolved</span>
          <strong>{resolvedCount}</strong>
        </div>
        <div>
          <span>Categories</span>
          <strong>{new Set(issues.map((issue) => issue.category || "General")).size}</strong>
        </div>
      </div>

      <div className="filter-tabs" aria-label="Issue filters">
        {FILTERS.map((filter) => (
          <button
            key={filter}
            className={`filter-tab ${activeFilter === filter ? "filter-tab-active" : ""}`}
            type="button"
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>

      {visibleIssues.length === 0 ? (
        <p className="empty-state">
          {issues.length === 0
            ? isAdmin
              ? "No issues have been submitted yet."
              : "No issues yet. Create your first report above."
            : "No complaints match this filter."}
        </p>
      ) : (
        <div className="issues-grid">
          {visibleIssues.map((issue) => {
            const status = getDisplayStatus(issue.status);
            const isUpdating = updatingId === issue._id;
            const footerDetails = [
              { label: "Category", value: issue.category || "General" },
              { label: "Reported by", value: getSubmittedBy(issue) },
              { label: "Contact", value: issue.user?.email || "Email not available" },
              { label: "Submitted", value: getSubmittedAt(issue) }
            ];

            return (
              <article key={issue._id} className="issue-item">
                {issue.image && (
                  <img src={issue.image} alt={issue.title} className="issue-image" />
                )}
                <div className="issue-title-row">
                  <h4>{issue.title}</h4>
                  <span className={`status-chip ${getStatusClass(status)}`}>{status}</span>
                </div>
                <p>{issue.description}</p>
                <div className="issue-location">
                  <span>Location</span>
                  <strong>{getIssueLocation(issue)}</strong>
                </div>
                <div className="issue-footnote">
                  {footerDetails.map((detail) => (
                    <span key={detail.label}>
                      <b>{detail.label}:</b> {detail.value}
                    </span>
                  ))}
                </div>
                {isAdmin && (
                  <label className="field issue-status-field">
                    <span>Status</span>
                    <select
                      value={status}
                      onChange={(event) => handleStatusChange(issue._id, event.target.value)}
                      disabled={isUpdating}
                    >
                      {ISSUE_STATUSES.map((statusOption) => (
                        <option key={statusOption} value={statusOption}>
                          {statusOption}
                        </option>
                      ))}
                    </select>
                  </label>
                )}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
