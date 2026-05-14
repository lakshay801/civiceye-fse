import React, { useEffect, useState } from "react";
import axios from "axios";
import API_BASE_URL from "../config/api";
const FALLBACK_STATUSES = ["Not Addressed", "Assigned", "In Progress", "Resolved"];

const getDisplayStatus = (status) => (status === "Pending" ? "Not Addressed" : status || "Not Addressed");
const getStatusClass = (status) => `issue-status-${status.toLowerCase().replace(/\s+/g, "-")}`;
const getIssueLocation = (issue) => issue.address?.fullAddress || issue.location || "Location not provided";

export default function AdminPortal() {
  const [activeView, setActiveView] = useState("complaints");
  const [users, setUsers] = useState([]);
  const [issues, setIssues] = useState([]);
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalIssues: 0,
    statusCounts: {}
  });
  const [issueStatuses, setIssueStatuses] = useState(FALLBACK_STATUSES);
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState("");

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchPortalData = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`${API_BASE_URL}/api/admin/portal`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        const portalData = res.data.data || {};
        setUsers(portalData.users || []);
        setIssues(portalData.issues || []);
        setStats(
          portalData.stats || {
            totalUsers: 0,
            totalIssues: 0,
            statusCounts: {}
          }
        );
        setIssueStatuses(portalData.issueStatuses || FALLBACK_STATUSES);
      } catch (error) {
        const message = error.response?.data?.message || "Failed to load admin portal";
        alert(message);
        setUsers([]);
        setIssues([]);
      } finally {
        setLoading(false);
      }
    };

    fetchPortalData();
  }, [token]);

  const refreshStatusCounts = (nextIssues) =>
    issueStatuses.reduce((counts, status) => {
      counts[status] = nextIssues.filter((issue) => getDisplayStatus(issue.status) === status).length;
      return counts;
    }, {});

  const handleStatusChange = async (issueId, status) => {
    try {
      setProcessingId(issueId);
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
      setIssues((currentIssues) => {
        const nextIssues = currentIssues.map((issue) =>
          issue._id === issueId ? updatedIssue : issue
        );

        setStats((currentStats) => ({
          ...currentStats,
          statusCounts: refreshStatusCounts(nextIssues)
        }));

        return nextIssues;
      });
    } catch (error) {
      const message = error.response?.data?.message || "Failed to update complaint status";
      alert(message);
    } finally {
      setProcessingId("");
    }
  };

  const handleDeleteUser = async (userId) => {
    try {
      setProcessingId(userId);
      await axios.delete(`${API_BASE_URL}/api/admin/user/${userId}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      setUsers((currentUsers) => {
        const nextUsers = currentUsers.filter((user) => user._id !== userId);
        setStats((currentStats) => ({
          ...currentStats,
          totalUsers: nextUsers.length
        }));
        return nextUsers;
      });
    } catch (error) {
      const message = error.response?.data?.message || "Failed to delete user";
      alert(message);
    } finally {
      setProcessingId("");
    }
  };

  if (loading) {
    return (
      <section className="card admin-portal-card">
        <p className="empty-state">Loading admin portal...</p>
      </section>
    );
  }

  return (
    <section className="card admin-portal-card">
      <div className="admin-portal-head">
        <div>
          <h3>Admin Portal</h3>
          <p className="muted dashboard-copy">
            View citizen complaints, update complaint progress, and manage registered accounts.
          </p>
        </div>

        <div className="admin-tabs" role="tablist" aria-label="Admin portal sections">
          <button
            className={`admin-tab ${activeView === "complaints" ? "admin-tab-active" : ""}`}
            type="button"
            onClick={() => setActiveView("complaints")}
          >
            Complaints
          </button>
          <button
            className={`admin-tab ${activeView === "users" ? "admin-tab-active" : ""}`}
            type="button"
            onClick={() => setActiveView("users")}
          >
            Users
          </button>
        </div>
      </div>

      <div className="admin-stat-grid">
        <div className="admin-stat">
          <span>Total Complaints</span>
          <strong>{stats.totalIssues || issues.length}</strong>
        </div>
        <div className="admin-stat">
          <span>Registered Users</span>
          <strong>{stats.totalUsers || users.length}</strong>
        </div>
        {issueStatuses.map((status) => (
          <div className="admin-stat" key={status}>
            <span>{status}</span>
            <strong>{stats.statusCounts?.[status] || 0}</strong>
          </div>
        ))}
      </div>

      {activeView === "complaints" ? (
        <div className="admin-view-panel">
          <div className="section-head">
            <div>
              <h3>Complaint Database</h3>
              <p className="muted dashboard-copy">
                Review every submitted complaint and mark its current progress.
              </p>
            </div>
            <span className="badge">{issues.length} complaints</span>
          </div>

          {issues.length === 0 ? (
            <p className="empty-state">No complaints have been submitted yet.</p>
          ) : (
            <div className="admin-complaint-list">
              {issues.map((issue) => {
                const status = getDisplayStatus(issue.status);
                const isProcessing = processingId === issue._id;

                return (
                  <article key={issue._id} className="admin-complaint-card">
                    <div className="issue-title-row">
                      <h4>{issue.title}</h4>
                      <span className={`status-chip ${getStatusClass(status)}`}>{status}</span>
                    </div>

                    <p>{issue.description}</p>

                    <div className="issue-meta">
                      <span>{issue.category || "General"}</span>
                      <span>{getIssueLocation(issue)}</span>
                      <span>{issue.user?.name || "Unknown user"}</span>
                      {issue.user?.email && <span>{issue.user.email}</span>}
                    </div>

                    <label className="field issue-status-field">
                      <span>Status</span>
                      <select
                        value={status}
                        onChange={(event) => handleStatusChange(issue._id, event.target.value)}
                        disabled={isProcessing}
                      >
                        {issueStatuses.map((statusOption) => (
                          <option key={statusOption} value={statusOption}>
                            {statusOption}
                          </option>
                        ))}
                      </select>
                    </label>

                    {issue.image && (
                      <img src={issue.image} alt={issue.title} className="issue-image" />
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        <div className="admin-view-panel">
          <div className="section-head">
            <div>
              <h3>User Database</h3>
              <p className="muted dashboard-copy">
                View registered accounts and remove citizen users when required.
              </p>
            </div>
            <span className="badge">{users.length} users</span>
          </div>

          {users.length === 0 ? (
            <p className="empty-state">No users found yet.</p>
          ) : (
            <div className="admin-user-table" role="table" aria-label="Registered users">
              <div className="admin-table-row admin-table-head" role="row">
                <span role="columnheader">Name</span>
                <span role="columnheader">Email</span>
                <span role="columnheader">Role</span>
                <span role="columnheader">Action</span>
              </div>

              {users.map((user) => {
                const isAdmin = user.role === "ADMIN";
                const isProcessing = processingId === user._id;

                return (
                  <div className="admin-table-row" role="row" key={user._id}>
                    <span role="cell">{user.name}</span>
                    <span role="cell">{user.email}</span>
                    <span role="cell">
                      <span className={`status-chip ${isAdmin ? "status-chip-admin" : ""}`}>
                        {user.role}
                      </span>
                    </span>
                    <span role="cell">
                      {!isAdmin ? (
                        <button
                          className="btn btn-secondary"
                          type="button"
                          onClick={() => handleDeleteUser(user._id)}
                          disabled={isProcessing}
                        >
                          {isProcessing ? "Working..." : "Delete"}
                        </button>
                      ) : (
                        <span className="muted">Protected</span>
                      )}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
