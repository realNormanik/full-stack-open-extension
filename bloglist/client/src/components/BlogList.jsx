import { Link } from "react-router-dom";

import useBlogStore from "../stores/blogStore";

const BlogList = () => {
  const blogs = useBlogStore((state) => state.blogs);

  if (blogs.length === 0) {
    return <p className="empty">Nothing has been published yet.</p>;
  };

  return (
    <ul className="blog-list">
      {blogs.map((blog) => (
        <li key={blog.id} className="blog-row">
          <Link to={`/blogs/${blog.id}`} className="blog-title">
            {blog.title}
          </Link>
          <span className="blog-byline">{blog.author}</span>
        </li>
      ))}
    </ul>
  );
};

export default BlogList;
