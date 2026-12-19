import React from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import { navItems, socialLinks } from "../data/navigation";

function Sidebar({ activeSection }) {
  return (
    <aside className="sidebar">
      <div className="profile">
        <img src="/images/profile.jpeg" alt="Buğra Yanılmaz" />
        <div className="profile-text">
          <h1>Buğra Yanılmaz</h1>
          <p>Software Developer</p>
        </div>
      </div>

      <nav className="nav-menu">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.id}
              to={item.path}
              className={`nav-item ${
                activeSection === item.id ? "active" : ""
              }`}
            >
              <div className="nav-item-content">
                <Icon className="custom-icon" />
                <span>{item.label}</span>
              </div>
              <span className="nav-item-number">{item.number}</span>
            </Link>
          );
        })}
      </nav>

      <div className="social">
        <h2>Online</h2>
        {socialLinks.map((link) => {
          const Icon = link.icon;
          return (
            <a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
            >
              <div className="social-link-content">
                <Icon className="custom-icon" />
                <span>{link.name}</span>
              </div>
              <FiArrowUpRight className="social-arrow" />
            </a>
          );
        })}
      </div>
    </aside>
  );
}

export default Sidebar;
