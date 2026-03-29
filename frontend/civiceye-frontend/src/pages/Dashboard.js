import React, { useEffect, useState } from "react";
import axios from "axios";

const API_BASE_URL = "http://localhost:5000";

export default function Dashboard() {
  const [issues, setIssues] = useState([]);

  useEffect(() => {
    axios
      .get(`${API_BASE_URL}/api/issues`)
      .then((res) => setIssues(res.data.data || []))
      .catch(() => setIssues([]));
  }, []);

  return (
    <section className="card issues-card">
      <div className="section-head">
        <h3>All Issues</h3>
        <span className="badge">{issues.length} total</span>
      </div>

      {issues.length === 0 ? (
        <p className="empty-state">No issues yet. Create your first report above.</p>
      ) : (
        <div className="issues-grid">
          {issues.map((issue) => (
            <article key={issue._id} className="issue-item">
              <h4>{issue.title}</h4>
              <p>{issue.description}</p>
              {issue.image && <img src={issue.image} alt={issue.title} className="issue-image" />}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}