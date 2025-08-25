export function getTheCard(getCard,openbtn,closebtn){
    openbtn.addEventListener("click", () => {
        getCard.classList.add("open");
    });

    closebtn.addEventListener("click", () => {
        getCard.classList.remove("open");
    });

}
