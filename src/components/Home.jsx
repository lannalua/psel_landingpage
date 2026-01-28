import React from "react";
import NavBar from "./Narbar";
import Bannerbackground from "../assets/home-banner-background.png";
import BannerImage from "../assets/home-banner-image.png";
import { FiArrowRight } from "react-icons/fi";


const Home = () => {
    return <>
        <NavBar/>
        <div className="home-container">
            <div className="home-banner-container">
                <img src={Bannerbackground} alt="" />
            </div>
        </div>
    </>;
};

export default Home;