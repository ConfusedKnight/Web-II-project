import MainBox from "./components/mainbox.jsx"
import ColorChangeButton from './components/colorChangeButton.jsx';
import "./App.css"
import { useSelector, useDispatch } from "react-redux";
import { bgChange, setColor } from "./slices/colorThemeSlice.js";

function App() {

  const dispatch = useDispatch();
  const currentColor = useSelector((state) => state.colorChange.value);

  let bgcol = "red";

  // if(currentColor === "white"){
  //   bgcol = "white";
  // }else{
  //   bgcol = "#05264d";
  // }

  return (
    <>
        <ColorChangeButton />
        <MainBox />

        <div className="design__thing">
        </div>
    </>
  )
}

export default App
