import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Feed = () => {
  const [posts, setPosts] = useState([
    {
      _id: '1',
      image:
        'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1200&q=80',
      caption: 'Beautiful',
    },
  ]);

  useEffect(() => {
    axios
      .get('http://localhost:3000/posts')
      .then((res) => {
        
        setPosts(res.data.posts);
      })
      .catch((err) => {
        console.error('Failed to fetch posts:', err);
      });
  }, []);

  return (
    <section className='feed-section'>
      {posts.length > 0 ? (
        posts.map((post) => (
          <div key={post._id} className='post-card'>
            <img src={post.image} alt={post.caption} />
            <p>{post.caption}</p>
          </div>
        ))
      ) : (
        <h1>No post available</h1>
      )}
    </section>
  );
};

export default Feed;