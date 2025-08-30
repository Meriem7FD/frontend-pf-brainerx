import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  
  const isAuthPage = ["/signin", "/signup"].includes(location.pathname);


  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  return (
    <nav className="navbar">
    
      <div className="nav-left">
        <img src="/logo.png" alt="logo" className="logo" />

        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>

          {!isAuthPage && (
            <>
              <li><a href="#possibilities">What is GPT?</a></li>
              <li><a href="#feature">Open AI</a></li>
              <li><a href="#girle">Case Studies</a></li>
              <li><a href="#blog">Library</a></li>
            </>
          )}
        </ul>
      </div>

      
      
        <div className="nav-right">
          <Link to="/signin">
            <button className="btn-signin">Sign in</button>
          </Link>
          <Link to="/signup">
            <button className="btn-signup">Sign up</button>
          </Link>
        </div>
     

      
      <button className="menu-toggle" onClick={() => setIsOpen(!isOpen)}>
        ☰
      </button>

      
      <div className={isOpen ? "mobile-menu open" : "mobile-menu"}>
        <ul className="nav-links-mobile">
          <li><Link to="/">Home</Link></li>

          {!isAuthPage && (
            <>
              <li><a href="#possibilities">What is GPT?</a></li>
              <li><a href="#feature">Open AI</a></li>
              <li><a href="#girle">Case Studies</a></li>
              <li><a href="#blog">Library</a></li>
            </>
          )}
        </ul>

        {!isAuthPage && (
          <div className="auth-buttons-mobile">
            <Link to="/signin">
              <button className="btn-signin">Sign in</button>
            </Link>
            <Link to="/signup">
              <button className="btn-signupp">Sign up</button>
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
