import React from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight, FiMenu } from "react-icons/fi";
import {
  GlassDropdownMenu,
  GlassDropdownMenuAnchor,
  GlassDropdownMenuContent,
  GlassDropdownMenuItem,
  GlassDropdownMenuSeparator,
  GlassDropdownMenuTrigger,
} from "./liquid-glass/glass-dropdown-menu";
import { navItems, socialLinks } from "../data/navigation";

// Phone navigation: the button in the top bar brings the menu up from the bottom.
function MobileMenu({ activeSection }) {
  // modal: the page behind does not scroll while the menu is open
  return (
    <GlassDropdownMenu modal>
      <header className="mobile-bar">
        <GlassDropdownMenuTrigger
          className="mobile-menu-trigger"
          aria-label="Open menu"
        >
          <FiMenu />
        </GlassDropdownMenuTrigger>
      </header>
      <GlassDropdownMenuAnchor className="mobile-menu-anchor" />
      <GlassDropdownMenuContent
        className="mobile-menu-content"
        aria-label="Main menu"
      >
        <div className="mobile-menu-profile" data-glass-item="">
          <img src="/images/profile.jpeg" alt="" />
          <div>
            <strong>Buğra Yanılmaz</strong>
            <span>Software Developer</span>
          </div>
        </div>
        <GlassDropdownMenuSeparator />
        {navItems.map(({ id, label, icon: Icon, path }) => (
          <GlassDropdownMenuItem
            key={id}
            className={activeSection === id ? "mobile-menu-item--active" : ""}
            aria-current={activeSection === id ? "page" : undefined}
            render={<Link to={path} />}
          >
            <Icon />
            {label}
          </GlassDropdownMenuItem>
        ))}
        <GlassDropdownMenuSeparator className="mobile-menu-social-line" />
        <div className="mobile-menu-heading" data-glass-item="">
          Online
        </div>
        {socialLinks.map(({ name, url, icon: Icon }) => (
          <GlassDropdownMenuItem
            key={name}
            render={
              // eslint-disable-next-line jsx-a11y/anchor-has-content
              <a href={url} target="_blank" rel="noopener noreferrer" />
            }
          >
            <Icon />
            {name}
            <FiArrowUpRight className="mobile-menu-arrow" />
          </GlassDropdownMenuItem>
        ))}
      </GlassDropdownMenuContent>
    </GlassDropdownMenu>
  );
}

export default MobileMenu;
