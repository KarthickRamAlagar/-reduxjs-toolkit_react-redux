import React from "react";
import { NavLink } from "react-router-dom";
import "./Header.css";

const Header = () => {
  return (
    <header className="header">
      <div className="logo">MyLogo</div>
      <nav className="nav-links">
        <NavLink to="/" className="nav-link">
          Home
        </NavLink>
        <NavLink to="/users" className="nav-link">
          User
        </NavLink>
        <NavLink to="/fetchedUsers" className="nav-link">
          FetchedUsers
        </NavLink>
      </nav>
    </header>
  );
};

export default Header;
