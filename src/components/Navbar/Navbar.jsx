import React, { useEffect, useRef } from "react";
import "./Navbar.css";
import logo from "../../assets/assets/logo.png";
import search__icon from "../../assets/assets/search_icon.svg";
import bell__icon from "../../assets/assets/bell_icon.svg";
import profile__img from "../../assets/assets/profile_img.png";
import caret__icon from "../../assets/assets/caret_icon.svg";
import { logout } from "../../Firebase";

const Navbar = () => {
  const navRef = useRef();

  useEffect(() => {
    window.addEventListener("scroll", () => {
      if (window.scrollY >= 80) {
        navRef.current.classList.add("nav__dark");
      } else {
        navRef.current.classList.remove("nav__dark");
      }
    });
  }, []);

  return (
    <div ref={navRef} className="navbar">
      <div className="navbar__left">
        <img src={logo} alt="Netflix Logo" />
        <ul>
          <li>Home</li>
          <li>TV Shows</li>
          <li>Movies</li>
          <li>New & Popular</li>
          <li>My List</li>
          <li>Browse by Languages</li>
        </ul>
      </div>
      <div className="navbar__right">
        <img src={search__icon} alt="Search Icon" className="icons" />
        <p>Children</p>
        <img src={bell__icon} alt="Bell Icon" className="icons" />
        <div className="navbar__profile">
          <img src={profile__img} alt="Profile Image" className="profile" />
          <img src={caret__icon} alt="Caret Icon" />
          <div className="dropdown">
            <p
              onClick={() => {
                logout();
              }}
            >
              Sign Out
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
