import "./mainicons.css";
import aboutme from "../assets/aboutme.jpg";
import linkslogo from "../assets/linkslogo.png";
import worklogo from "../assets/worklogo.png";
import AboutMePage from "./aboutmepage.jsx";
import LinksPage from "./linkspage.jsx";
import {useRef, useEffect} from "react";
import {getTheCard} from "./mainicons.js";

const MainIcons = () => {
    
    const abtCard = useRef(null);
    const linksCard = useRef(null);
    const openabtCard = useRef(null);
    const openlinksCard = useRef(null);
    const closeabtCard = useRef(null);
    const closelinksCard = useRef(null);

    useEffect(() => {

        if(abtCard.current && openabtCard.current && closeabtCard.current){
            getTheCard(abtCard.current, openabtCard.current, closeabtCard.current);
        }

        if(linksCard.current && openlinksCard.current && closelinksCard.current){
            getTheCard(linksCard.current, openlinksCard.current, closelinksCard.current);
        } 

    }, []);
    
    return(
        <>
            <div className="icons">
                <img src= {aboutme} id="about" ref={openabtCard}></img>
                <img src= {linkslogo} id="links" ref={openlinksCard}></img>
                <a href="https://github.com/ConfusedKnight?tab=repositories" target = "_blank"><img src= {worklogo} id="work"></img></a>
            </div>

            <div className = "abtme" ref={abtCard}>
                    <AboutMePage ref={closeabtCard}/>
            </div>

            <div className = "abtme" ref={linksCard}>
                    <LinksPage ref={closelinksCard}/>
            </div>
        </>
    );
}

export default MainIcons;
