import { Component } from "react";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  };

  static getDerivedStateFromError() {
    return { hasError: true };
  };

  componentDidCatch(error, info) {
    console.error(
      "Rendering error caught by ErrorBoundary:",
      error,
      info.componentStack,
    );
  };

  render() {
    if (this.state.hasError) {
      return (
        <div role="alert" className="fallback">
          <h2>Something went wrong</h2>
          <p className="page-lead">
            An unexpected error occurred. Please try refreshing the page.
          </p>
          <a href="/" className="btn btn-primary">
            Back to the list
          </a>
        </div>
      );
    };

    return this.props.children;
  };
};

export default ErrorBoundary;
