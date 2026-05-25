import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api';

export default function EditPost() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: '', content: '' });
  const [error, setError] = useState('');

  useEffect(() => {
    api.get(`/posts/${id}`).then(res => {
      if (res.data.author._id !== user?.id) { navigate('/'); return; }
      setForm({ title: res.data.title, content: res.data.content });
    }).catch(() => navigate('/'));
  }, [id, user, navigate]);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    try {
      await api.put(`/posts/${id}`, form);
      navigate(`/posts/${id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update post');
    }
  };

  return (
    <div className="form-box" style={{ maxWidth: 660, margin: '32px auto' }}>
      <h2>Edit post</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Title</label>
          <input name="title" value={form.title} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Content</label>
          <textarea name="content" value={form.content} onChange={handleChange} required style={{ minHeight: 200 }} />
        </div>
        {error && <p className="error">{error}</p>}
        <div style={{ display: 'flex', gap: 10 }}>
          <button type="button" className="btn-secondary" onClick={() => navigate(`/posts/${id}`)}>Cancel</button>
          <button type="submit" className="btn-primary" style={{ flex: 1 }}>Save Changes</button>
        </div>
      </form>
    </div>
  );
}
