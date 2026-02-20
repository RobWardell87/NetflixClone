import React from "react";
import "./Home.css";
import Navbar from "../../components/Navbar/Navbar";
import hero__banner from "../../assets/assets/hero_banner.jpg";
import hero__title from "../../assets/assets/hero_title.png";
import play__icon from "../../assets/assets/play_icon.png";
import info__icon from "../../assets/assets/info_icon.png";
import TitleCards from "../../components/TitleCards/TitleCards";
import Footer from "../../components/Footer/Footer";

const Home = () => {
  return (
    <div className="home">
      <Navbar />
      <div className="hero">
        <img src={hero__banner} alt="Hero Banner" className="banner__img" />
        <div className="hero__caption">
          <img src={hero__title} alt="Hero Title" className="caption__img" />
          <p>
            Discovering his ties to a secret ancient order, a young man living
            in modern Istanbul embarks on a quest to save the city from an
            immortal enemy.
          </p>
          <div className="hero__btns">
            <button className="btn">
              <img src={play__icon} alt="Play Icon" />
              Play
            </button>
            <button className="btn dark__btn">
              <img src={info__icon} alt="Play Icon" />
              More Info
            </button>
          </div>
          <TitleCards />
        </div>
      </div>
      <div className="more__cards">
        <TitleCards title={"Trending Now"} category={"top_rated"} />
        <TitleCards title={"Blockbusters"} category={"popular"} />
        <TitleCards title={"Only on Netflix"} category={"now_playing"} />
        <TitleCards title={"Popular on Netflix"} category={"upcoming"} />
      </div>
      <Footer />
    </div>
  );
};

export default Home;
