import React from "react";
import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <div>
      <nav className="flex gap-4 justify-center mt-2 text-red-400">
        <NavLink
          to="/"
          className={({ isActive }) => (isActive ? "text-green-400" : "")}
        >
          Home
        </NavLink>
        <NavLink
          to="/about"
          className={({ isActive }) => (isActive ? "text-green-400" : "")}
        >
          About
        </NavLink>
        <NavLink to="/contact">Contact</NavLink>
        <NavLink to="/dashboard">Dashboard</NavLink>
      </nav>
    </div>
  );
}
