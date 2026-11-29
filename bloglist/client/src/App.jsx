import { useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import ErrorBoundary from "./components/ErrorBoundary.jsx";
import NavMenu from "./components/NavMenu.jsx";
import Footer from "./components/Footer.jsx";
import NotFound from "./components/NotFound.jsx";
import Notification from "./components/Notification.jsx";
import BlogForm from "./components/BlogForm.jsx";
import BlogList from "./components/BlogList.jsx";
import Blog from "./components/Blog.jsx";
import Users from "./components/Users.jsx";
import User from "./components/User.jsx";
import LoginForm from "./components/LoginForm.jsx";
import useBlogStore from "./stores/blogStore";
import useUserStore from "./stores/userStore";

const Home = () => (
  <>
    <div className="page-head">
      <h2>Blogs</h2>
      <p className="page-lead">Articles shared by our community of writers.</p>
    </div>
    <BlogList />
  </>
);

const NewBlog = () => {
  const user = useUserStore((state) => state.user);
  return user ? <BlogForm /> : <Navigate to="/login" replace />;
};

const App = () => {
  const initializeBlogs = useBlogStore((state) => state.initializeBlogs);

  useEffect(() => {
    initializeBlogs();
  }, [initializeBlogs]);

  return (
    <>
      <NavMenu />
      <main className="page">
        <Notification />
        <ErrorBoundary>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<LoginForm />} />
            <Route path="/create" element={<NewBlog />} />
            <Route path="/blogs/:id" element={<Blog />} />
            <Route path="/users" element={<Users />} />
            <Route path="/users/:username" element={<User />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </ErrorBoundary>
      </main>
      <Footer />
    </>
  );
};

export default App;
