import React, { useState } from "react";
import axios from "axios";

const API_BASE_URL = "http://localhost:5000";

export default function IssueForm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!title || !description) {
      alert("Title and description are required");
      return;
    }

    try {
      setSubmitting(true);
      const formData = new FormData();
      formData.append("title", title);
      formData.append("description", description);
      if (image) {
        formData.append("image", image);
      }

      const token = localStorage.getItem("token");

      await axios.post(`${API_BASE_URL}/api/issues`, formData, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      setTitle("");
      setDescription("");
      setImage(null);
      alert("Issue created");
    } catch (error) {
      const message = error.response?.data?.message || "Failed to create issue";
      alert(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="card issue-form-card">
      <h3>Create New Issue</h3>
      <p className="muted">Describe what happened and attach an image if available.</p>

      <div className="form-grid">
        <label className="field">
          <span>Title</span>
          <input
            placeholder="Broken street light near market"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </label>

        <label className="field">
          <span>Description</span>
          <textarea
            placeholder="Provide location and details..."
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </label>

        <label className="field">
          <span>Photo (optional)</span>
          <input type="file" onChange={(e) => setImage(e.target.files?.[0] || null)} />
        </label>
      </div>

      <button className="btn btn-primary" onClick={handleSubmit} disabled={submitting}>
        {submitting ? "Submitting..." : "Submit Issue"}
      </button>
    </section>
  );
}