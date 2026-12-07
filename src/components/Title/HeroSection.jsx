import React from 'react';
import './HeroSection.css';
import Logo from "../Logo.jsx";

const HeroSection = ({children}) => {
    return (
        <div className="HeroContainer">

            <div className="ProfileCardZone">
                <Logo />
                <h1><span className="Highlight">N</span>iklas Rauhala</h1>
                <p>I am learning basic programming on my free time, read GDPR and find curiosity in cybersecurity. Currently studying at <a href="https://redu.fi" target="_blank" rel="noreferrer noopener" style={{color: "inherit", textDecoration: "none"}}><span className="greenhighlight">REDU</span></a></p>
            </div>

            <div className="HeroSection">
                <h2>Learning to be Front End & Backend Developer</h2>
                   {children}
            </div>

        </div>
    );
}

export default HeroSection;