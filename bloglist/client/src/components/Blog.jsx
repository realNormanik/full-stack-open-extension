import { useParams, useNavigate } from "react-router-dom";

import NotFound from "./NotFound";
import CommentForm from "./CommentForm";
import useBlogStore from "../stores/blogStore";
import useUserStore from "../stores/userStore";
import useNotificationStore from "../stores/notificationStore";

const Blog = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const blog = useBlogStore((state) => state.blogs.find((b) => b.id === id));
  const initialized = useBlogStore((state) => state.initialized);
  const likeBlog = useBlogStore((state) => state.likeBlog);
  const removeBlog = useBlogStore((state) => state.removeBlog);
  const user = useUserStore((state) => state.user);
  const setNotification = useNotificationStore((state) => state.setNotification);

  if (!initialized) {
    return null;
  };

  if (!blog) {
    return <NotFound />;
  };

  const handleLike = async () => {
    try {
      await likeBlog(blog);
    } catch (error) {
      setNotification(error.message, "error");
    };
  };

  const handleRemove = async () => {
    if (!window.confirm(`Remove blog ${blog.title} by ${blog.author}?`)) {
      return;
    };
    try {
      await removeBlog(blog.id);
      setNotification(`blog ${blog.title} removed`);
      navigate("/");
    } catch (error) {
      setNotification(error.message, "error");
    };
  };

  return (
    <article className="panel">
      <div className="page-head">
        <h2>{blog.title}</h2>
        <p className="blog-meta">
          <span>by {blog.author}</span>
          <span>added by {blog.user.name}</span>
        </p>
      </div>
      <a href={blog.url} className="blog-url">
        {blog.url}
      </a>
      <div className="stat-row">
        <span className="chip">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 640 640"
            fill="currentColor"
            width="16"
            height="16"
          >
            <path d="M305 151.1L320 171.8L335 151.1C360 116.5 400.2 96 442.9 96C516.4 96 576 155.6 576 229.1L576 231.7C576 343.9 436.1 474.2 363.1 529.9C350.7 539.3 335.5 544 320 544C304.5 544 289.2 539.4 276.9 529.9C203.9 474.2 64 343.9 64 231.7L64 229.1C64 155.6 123.6 96 197.1 96C239.8 96 280 116.5 305 151.1z" />
          </svg>
          {blog.likes} 
          likes
        </span>
        <button className="btn btn-primary btn-sm" onClick={handleLike}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 640 640"
            fill="currentColor"
            width="16"
            height="16"
          >
            <path d="M144 224C161.7 224 176 238.3 176 256L176 512C176 529.7 161.7 544 144 544L96 544C78.3 544 64 529.7 64 512L64 256C64 238.3 78.3 224 96 224L144 224zM334.6 80C361.9 80 384 102.1 384 129.4L384 133.6C384 140.4 382.7 147.2 380.2 153.5L352 224L512 224C538.5 224 560 245.5 560 272C560 291.7 548.1 308.6 531.1 316C548.1 323.4 560 340.3 560 360C560 383.4 543.2 402.9 521 407.1C525.4 414.4 528 422.9 528 432C528 454.2 513 472.8 492.6 478.3C494.8 483.8 496 489.8 496 496C496 522.5 474.5 544 448 544L360.1 544C323.8 544 288.5 531.6 260.2 508.9L248 499.2C232.8 487.1 224 468.7 224 449.2L224 262.6C224 247.7 227.5 233 234.1 219.7L290.3 107.3C298.7 90.6 315.8 80 334.6 80z" />
          </svg>
          like
        </button>
        {user && user.username === blog.user.username && (
          <button className="btn btn-danger btn-sm" onClick={handleRemove}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 640 640"
              fill="currentColor"
              width="16"
              height="16"
            >
              <path d="M232.7 69.9L224 96L128 96C110.3 96 96 110.3 96 128C96 145.7 110.3 160 128 160L512 160C529.7 160 544 145.7 544 128C544 110.3 529.7 96 512 96L416 96L407.3 69.9C402.9 56.8 390.7 48 376.9 48L263.1 48C249.3 48 237.1 56.8 232.7 69.9zM512 208L128 208L149.1 531.1C150.7 556.4 171.7 576 197 576L443 576C468.3 576 489.3 556.4 490.9 531.1L512 208z" />
            </svg>
            delete
          </button>
        )}
      </div>
      <section className="comment-section">
        <h3>comments</h3>
        <CommentForm blogId={blog.id} />
        {blog.comments.length === 0 ? (
          <p className="empty">No comments yet. Start the conversation.</p>
        ) : (
          <ul className="comment-list">
            {blog.comments.map((comment, i) => (
              <li key={i} className="comment-item">
                <p className="comment-text">{comment.text}</p>
                <p className="comment-meta">
                  <span>
                    {comment.author ? comment.author.name : "Anonymous"}
                  </span>
                  <time dateTime={comment.createdAt}>
                    {new Date(comment.createdAt).toLocaleString(undefined, {
                      dateStyle: "medium",
                      timeStyle: "short",
                    })}
                  </time>
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </article>
  );
};

export default Blog;
