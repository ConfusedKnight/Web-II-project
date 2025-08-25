import "./mainbox.css"
import MainIcons from "./mainicons.jsx"
const MainBox = () => {

    return(

        <>
            <section className = "container">
                <div className = "main__box">
                    <div className = "top-design">
                       <p>home</p> 
                    </div>

                    <div className = "main_content">
                        <div className = "greetings">
                            <p id="main_greetings">hi! <span id = "my_name">i'm aarush</span></p>
                            <p id="sub_greetings">welcome to my website</p>
                        </div>
                        
                        <div class="icons_part">
                            <MainIcons />
                        </div>
                    </div>
                </div>
            </section>
        </>
        
    );

}

export default MainBox
