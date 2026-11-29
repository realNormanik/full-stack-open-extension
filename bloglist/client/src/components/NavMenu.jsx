import { Link, NavLink } from "react-router-dom";

import useUserStore from "../stores/userStore";

const NavMenu = () => {
  const user = useUserStore((state) => state.user);
  const logout = useUserStore((state) => state.logout);

  return (
    <header className="topbar">
      <div className="topbar-inner">
        <Link to="/" className="brand">
          <span className="brand-mark" aria-hidden="true">
            B
          </span>
          <span>Bloglist</span>
        </Link>
        <nav className="nav" aria-label="Main">
          <NavLink to="/" end className="nav-link">
            blogs
          </NavLink>
          <NavLink to="/users" className="nav-link">
            users
          </NavLink>
          {user && (
            <NavLink to="/create" className="nav-link">
              new blog
            </NavLink>
          )}
        </nav>
        <div className="topbar-end">
          {user ? (
            <>
              <span className="session-name">{user.name}</span>
              <button className="btn btn-secondary btn-sm" onClick={logout}>
                logout
              </button>
            </>
          ) : (
            <NavLink to="/login" className="nav-link">
              login
            </NavLink>
          )}
        </div>
      </div>
    </header>
  );
};

export default NavMenu;
