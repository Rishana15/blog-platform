import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api';

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    api.get('/posts')
      .then(res => setPosts(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <div style={{textAlign:'center', padding:'80px 20px', color:'#8a8070'}}>
      <p style={{fontFamily:'Playfair Display, serif', fontSize:22}}>Loading stories...</p>
    </div>
  );

  return (
    <div>
      <div className="page-header">
        <h1>Latest Posts</h1>
        <span>{posts.length} {posts.length === 1 ? 'story' : 'stories'}</span>
      </div>

      {posts.length === 0 && (
        <div className="empty-state">
          <h3>No stories yet.</h3>
          <p style={{marginBottom:24}}>Be the first to share something worth reading.</p>
          {user
            ? <Link to="/create" className="write-btn">Write the first post</Link>
            : <Link to="/register" className="write-btn">Get started</Link>
          }
        </div>
      )}

      {posts.map(post => (
        <div key={post._id} className="post-card" onClick={() => navigate(`/posts/${post._id}`)}>
          <h2>{post.title}</h2>
          <div className="meta">
            By <strong>{post.author?.username}</strong> &nbsp;&middot;&nbsp;{' '}
            {new Date(post.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
          </div>
          <p>{post.content.substring(0, 200)}{post.content.length > 200 ? '...' : ''}</p>
          <span className="read-more">Read more →</span>
        </div>
      ))}
    </div>
  );
}
