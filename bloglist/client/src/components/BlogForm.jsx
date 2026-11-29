import { useState } from "react";
import { useNavigate } from "react-router-dom";

import useBlogStore from "../stores/blogStore";
import useNotificationStore from "../stores/notificationStore";

const BlogForm = () => {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [url, setUrl] = useState("");
  const navigate = useNavigate();
  const createBlog = useBlogStore((state) => state.createBlog);
  const setNotification = useNotificationStore((state) => state.setNotification);

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const blog = await createBlog({ title, author, url });
      setNotification(`a new blog ${blog.title} added`);
      setTitle("");
      setAuthor("");
      setUrl("");
      navigate("/");
    } catch (error) {
      setNotification(error.message, "error");
    };
  };

  return (
    <form onSubmit={handleSubmit} className="panel form-stack w-full">
      <h2>create new</h2>
      <div className="form-group">
        <label htmlFor="blog-title" className="form-label">
          title
        </label>
        <input
          id="blog-title"
          className="form-input"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>
      <div className="form-group">
        <label htmlFor="blog-author" className="form-label">
          author
        </label>
        <input
          id="blog-author"
          className="form-input"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />
      </div>
      <div className="form-group">
        <label htmlFor="blog-url" className="form-label">
          url
        </label>
        <input
          id="blog-url"
          className="form-input"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />
      </div>
      <button type="submit" className="btn btn-primary">
        create
      </button>
    </form>
  );
};

export default BlogForm;
