import { Link } from "react-router-dom";
import "./welcome.css";

const Welcome = () => {
  return (
    <div className="welcome-container">
      <div className="welcome-card">
        <h1>🎉 Welcome!</h1>
        <p>You are now signed in successfully 🚀</p>
        <Link to="/" className="welcome-btn">
          Go Home
        </Link>
      </div>
    </div>
  );
};

export default Welcome;
