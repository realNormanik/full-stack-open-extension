import { Link } from "react-router-dom";

const NotFound = () => (
  <div className="fallback">
    <h2>Page not found</h2>
    <p className="page-lead">The page you are looking for does not exist.</p>
    <Link to="/" className="btn btn-primary">
      Back to the list
    </Link>
  </div>
);

export default NotFound;
