import React, { useState } from 'react';
import UploadImage from './UploadImage';

function CreateItem({ onAddItem, setPage }) {
  const [form, setForm] = useState({
    title: "",
    category: "Textbooks",
    price: "",
    description: "",
    image: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value
    });
  };

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setForm({ ...form, image: URL.createObjectURL(file) });
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (onAddItem) {
      onAddItem({ ...form, id: Date.now() });
    }
    setMessage("Item created successfully!");
    setForm({ title: "", category: "Textbooks", price: "", description: "", image: "" });
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <header className="auth-header">
          <h2>Post New Item</h2>
        </header>

        <div className="message-box">{message}</div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Title</label>
            <input
              type="text"
              name="title"
              placeholder="Enter item title"
              value={form.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Category</label>
            <select name="category" value={form.category} onChange={handleChange}>
              <option value="Textbooks">Textbooks</option>
              <option value="Electronics">Electronics</option>
              <option value="Supplies">Supplies</option>
            </select>
          </div>

          <div className="form-group">
            <label>Price (EGP)</label>
            <input
              type="number"
              name="price"
              placeholder="Enter price"
              value={form.price}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              placeholder="Enter item description"
              value={form.description}
              onChange={handleChange}
              required
            ></textarea>
          </div>

          <UploadImage imagePreview={form.image} onImageChange={handleImageChange} />

          <div className="profile-actions">
            <button type="submit" className="btn-primary">Create Item</button>
            <button type="button" className="btn-secondary" onClick={() => setPage("items")}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateItem;