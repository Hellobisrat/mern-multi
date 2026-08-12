import { useEffect, useState } from "react";
import { API_URL } from "../config";

export default function Home() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch(`${API_URL}/posts`)
      .then(res => res.json())
      .then(data => setPosts(data));
  }, []);

  return (
    <div>
      <h1>Blog Posts</h1>
      {posts.map(post => (
        <div key={post._id}>
          <a href={`/post/${post._id}`}>
            <h2>{post.title}</h2>
          </a>
          <p>{post.content.substring(0, 100)}...</p>
        </div>
      ))}
    </div>
  );
}
