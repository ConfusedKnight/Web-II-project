import sun from '../assets/sun.png';
import moon from '../assets/moon.png';
import chaticon from '../assets/chaticon.png';
import { Link } from 'react-router';

import { useSelector, useDispatch } from "react-redux";
import { bgChange, setColor } from "../slices/colorThemeSlice.js";

import { useEffect } from "react";

const ColorChangeButton = () => {

  const currentIcon = sun; 
  
  const dispatch = useDispatch();
  const currentColor = useSelector((state) => state.colorChange.value);

  useEffect(() => {
    const getColor = localStorage.getItem("prev_color");

    if(getColor){
      dispatch(setColor(getColor));
    }
  },[dispatch])



  useEffect(()=> { 
      document.body.style.backgroundColor = currentColor;
      localStorage.setItem("prev_color", currentColor);
    }
  ,[currentColor])

  let icon;
  if(currentColor === "white"){
    icon = sun;
  }else{
    icon = moon;
  }

  return(
    <div style={{display: "flex", flexDirection: 'row',width: "100%"}}>
      <img src={icon} style={{padding: "10px",}} onClick={() => dispatch(bgChange())}></img>
      <Link to="/profile">    
        <img src={chaticon} style={{padding: "10px", width: "70px", height: "70px", justifyContent: 'flex-end',}}></img>
      </Link>
    </div>
  ); 
 
}

export default ColorChangeButton;
