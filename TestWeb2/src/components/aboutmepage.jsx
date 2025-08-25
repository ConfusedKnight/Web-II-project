import "./aboutmepage.css";
import {useEffect, useRef, forwardRef} from "react";
import {movethecardplz} from "./aboutmepage.js";
import knight from "../assets/knight.png";

const AboutMePage = forwardRef((props,ref) => {

    const cardRef = useRef(null);

    useEffect(() => {
    
        if(cardRef.current){
            movethecardplz(cardRef.current);
        }

    }, []);
    return(
        <>
            <section className = "abtme__container">
                <div className = "abtme__main__box" ref={cardRef}>
                    <div className = "abtme__top-design">
                        <p>About me</p> 
                        <p id="cross" ref={ref}>[ x ]</p>
                    </div>

                    <div className = "abtme__main_content">
                        <img src={knight} id="skellyimg"></img>
                        <div className = "abtme__greetings">
                            <p id="abtme__main_greetings">Aarush <span id = "abtme__my_name">Dangol</span></p>
                            <p id="abtme__sub_greetings">
                                <ul>
                                    <li>warhammer fan</li>
                                    <li>avid reader</li>
                                    <li>gamer (bad at it)</li>
                                </ul>
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
});

export default AboutMePage;
