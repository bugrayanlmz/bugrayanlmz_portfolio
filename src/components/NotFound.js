import React from "react";
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="main-content active">
      <div className="intro">
        <h1 className="section-title">Page not found</h1>
        <p>The page you are looking for doesn't exist or has been moved.</p>
        <div className="buttons">
          <Link to="/" className="btn btn-primary">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default NotFound;
