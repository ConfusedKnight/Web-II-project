import "./linkspage.css";
import {useEffect, useRef, forwardRef} from "react";
import {movethecardplz} from "./linkspage.js";
import linkedin from "../assets/linkedin.png";
import instagram from "../assets/instagram.png";
import discord from "../assets/discord.png";
import youtube from "../assets/youtube.png";

const LinksPage = forwardRef((props,ref) => {

    const cardRef = useRef(null);

    useEffect(() => {
    
        if(cardRef.current){
            movethecardplz(cardRef.current);
        }

    }, []);
    return(
        <>
            <section className = "links__container">
                <div className = "links__main__box" ref={cardRef}>
                    <div className = "links__top-design">
                        <p>Links</p> 
                        <p id="cross" ref={ref}>[ x ]</p>
                    </div>
                    
                    <div className = "links__main_content">
                        <div className="links__main_greetings">
                            <p id="link__hello">come say hi</p>
                        </div>
                        <div className="links__icon">
                            <a href="https://www.linkedin.com/in/aarush-dangol-a5393836b/" target="_blank"><img src={linkedin}></img></a>  
                            <a href="https://www.instagram.com/dangol_aarush/?hl=en" target="_blank"><img src={instagram}></img></a>  
                            <a href="https://discord.gg/n2QKyBf4" target="_blank"><img src={discord}></img></a>  
                            <a href="https://www.youtube.com/watch?v=xvFZjo5PgG0&ab_channel=Duran" target="_blank"><img src={youtube}></img></a>  
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
});

export default LinksPage;
