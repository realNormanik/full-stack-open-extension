import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";

import userService from "../services/users";

const User = () => {
  const { username } = useParams();
  const [user, setUser] = useState(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    userService
      .getOne(username)
      .then(setUser)
      .catch(() => setNotFound(true));
  }, [username]);

  if (notFound) {
    return <p className="empty">User not found</p>;
  };

  if (!user) {
    return null;
  };

  return (
    <>
      <div className="page-head">
        <h2>{user.name}</h2>
        <p className="page-lead">@{user.username}</p>
      </div>
      <h3>added blogs</h3>
      {user.blogs.length === 0 ? (
        <p className="empty">This user has not added anything yet.</p>
      ) : (
        <ul className="blog-list">
          {user.blogs.map((blog) => (
            <li key={blog.id} className="blog-row">
              <Link to={`/blogs/${blog.id}`} className="blog-title">
                {blog.title}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
};

export default User;
