import React from "react";
import "./Footer.css";
import youTube__icon from "../../assets/assets/youtube_icon.png";
import twitter__icon from "../../assets/assets/twitter_icon.png";
import instagram__icon from "../../assets/assets/instagram_icon.png";
import faceBook__icon from "../../assets/assets/facebook_icon.png";

const Footer = () => {
  return (
    <div className="footer">
      <div className="footer__icons">
        <img src={youTube__icon} alt="YouTube Icon" />
        <img src={twitter__icon} alt="Twitter Icon" />
        <img src={instagram__icon} alt="Instagram Icon" />
        <img src={faceBook__icon} alt="Facebook Icon" />
      </div>
      <ul>
        <li>Audio Description</li>
        <li>Help Center</li>
        <li>Gift Cards</li>
        <li>Media Center</li>
        <li>Investor Relations</li>
        <li>Careers</li>
        <li>Terms of Use</li>
        <li>Privacy</li>
        <li>Legal Notices</li>
        <li>Cookie Preferences</li>
        <li>Corporate Information</li>
        <li>Contact Us</li>
      </ul>
      <p className="copyright__text">&copy; 1997-2026 Netflix Inc.</p>
    </div>
  );
};

export default Footer;
