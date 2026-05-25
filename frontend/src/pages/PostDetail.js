import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api';

export default function PostDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api.get(`/posts/${id}`), api.get(`/comments/${id}`)])
      .then(([postRes, commentsRes]) => {
        setPost(postRes.data);
        setComments(commentsRes.data);
      })
      .catch(() => navigate('/'))
      .finally(() => setLoading(false));
  }, [id, navigate]);

  const handleDelete = async () => {
    if (!window.confirm('Delete this post?')) return;
    await api.delete(`/posts/${id}`);
    navigate('/');
  };

  const handleComment = async e => {
    e.preventDefault();
    if (!commentText.trim()) return;
    try {
      const res = await api.post(`/comments/${id}`, { text: commentText });
      setComments([...comments, res.data]);
      setCommentText('');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to add comment');
    }
  };

  const handleDeleteComment = async (commentId) => {
    await api.delete(`/comments/${commentId}`);
    setComments(comments.filter(c => c._id !== commentId));
  };

  if (loading) return <p style={{ marginTop: 40, textAlign: 'center' }}>Loading...</p>;
  if (!post) return null;

  const isAuthor = user && post.author?._id === user.id;

  return (
    <div>
      <div className="post-detail">
        <h1>{post.title}</h1>
        <div className="meta">
          By <strong>{post.author?.username}</strong> &middot;{' '}
          {new Date(post.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
        </div>
        <div className="content">{post.content}</div>
        {isAuthor && (
          <div className="post-actions">
            <Link to={`/edit/${post._id}`}><button className="btn-secondary">Edit</button></Link>
            <button className="btn-danger" onClick={handleDelete}>Delete</button>
          </div>
        )}
      </div>

      <div className="comments-section">
        <h3>Comments ({comments.length})</h3>
        {comments.length === 0 && <p style={{ color: '#aaa', fontSize: 14 }}>No comments yet. Be the first!</p>}
        {comments.map(c => (
          <div key={c._id} className="comment-item">
            <div>
              <span className="author">{c.author?.username}</span>
              <span className="time">{new Date(c.createdAt).toLocaleDateString()}</span>
              {user && c.author?._id === user.id && (
                <button
                  onClick={() => handleDeleteComment(c._id)}
                  style={{ float: 'right', background: 'none', border: 'none', color: '#e74c3c', cursor: 'pointer', fontSize: 13 }}
                >
                  Delete
                </button>
              )}
            </div>
            <p>{c.text}</p>
          </div>
        ))}

        {user ? (
          <form className="comment-form" onSubmit={handleComment}>
            <input
              value={commentText}
              onChange={e => setCommentText(e.target.value)}
              placeholder="Write a comment..."
            />
            <button type="submit">Post</button>
          </form>
        ) : (
          <p style={{ marginTop: 16, fontSize: 14, color: '#888' }}>
            <Link to="/login" style={{ color: '#1a1a2e', fontWeight: 500 }}>Login</Link> to leave a comment.
          </p>
        )}
      </div>
    </div>
  );
}
