import React, { useState } from "react";
import axios from "axios";
import API_BASE_URL from "../config/api";

const categories = [
  "Street lights",
  "Road damage",
  "Waste collection",
  "Drainage",
  "Water logging",
  "Public hazard",
  "General"
];

export default function IssueForm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState("General");
  const [image, setImage] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!title || !description || !location) {
      alert("Title, description, and location are required");
      return;
    }

    try {
      setSubmitting(true);
      const formData = new FormData();
      formData.append("title", title);
      formData.append("description", description);
      formData.append("location", location);
      formData.append("category", category);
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
      setLocation("");
      setCategory("General");
      setImage(null);
      window.dispatchEvent(new Event("issue-created"));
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
      <div className="form-card-head">
        <span className="form-mark" aria-hidden="true">+</span>
        <div>
          <h3>Create New Issue</h3>
          <p className="muted">Add the essentials and help reviewers route it faster.</p>
        </div>
      </div>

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
            placeholder="Describe the issue clearly..."
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </label>

        <label className="field">
          <span>Location</span>
          <input
            placeholder="Market Road, Ward 12, near bus stop"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
        </label>

        <label className="field">
          <span>Category</span>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {categories.map((categoryOption) => (
              <option key={categoryOption} value={categoryOption}>
                {categoryOption}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>Photo (optional)</span>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files?.[0] || null)}
          />
        </label>
      </div>

      {image && (
        <div className="selected-file">
          <span>{image.name}</span>
          <button type="button" className="link-btn" onClick={() => setImage(null)}>
            Remove
          </button>
        </div>
      )}

      <button className="btn btn-primary" onClick={handleSubmit} disabled={submitting}>
        {submitting ? "Submitting..." : "Submit Issue"}
      </button>
    </section>
  );
}
