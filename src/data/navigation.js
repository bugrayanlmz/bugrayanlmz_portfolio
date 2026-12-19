import { FiHome, FiMap, FiLayers, FiNavigation, FiEdit3 } from "react-icons/fi";
import { FaInstagram, FaLinkedin, FaGithub } from "react-icons/fa6";

// Shared by the desktop sidebar and the mobile menu.
export const navItems = [
  { id: "about", label: "Home", icon: FiHome, number: "1", path: "/" },
  {
    id: "projects",
    label: "Projects",
    icon: FiLayers,
    number: "2",
    path: "/projects",
  },
  {
    id: "writing",
    label: "Writing",
    icon: FiEdit3,
    number: "3",
    path: "/writing",
  },
  {
    id: "journey",
    label: "Journey",
    icon: FiMap,
    number: "4",
    path: "/journey",
  },
  {
    id: "trips",
    label: "Trips",
    icon: FiNavigation,
    number: "5",
    path: "/trips",
  },
];

export const socialLinks = [
  { name: "GitHub", url: "https://github.com/bugrayanlmz", icon: FaGithub },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/bugrayanlmz/",
    icon: FaLinkedin,
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/bugrayanlmz/",
    icon: FaInstagram,
  },
];
