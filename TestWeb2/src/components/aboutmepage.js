export function movethecardplz(card){

let newX = 0, newY = 0;
let startX = 0, startY = 0;

//getelement not working why?????????
// const card = document.getElementByClassName('aboutme__main__box')


card.addEventListener('mousedown', mouseDown)


function mouseDown(e){
    startX = e.clientX
    startY = e.clientY

    document.addEventListener('mousemove', mouseMove)
    document.addEventListener('mouseup', mouseUp)

    card.style.zIndex += 10;
}

function mouseMove(e){
    newX = startX - e.clientX
    newY = startY - e.clientY

    startX = e.clientX
    startY = e.clientY

    card.style.top = (card.offsetTop - newY) + 'px'
    card.style.left = (card.offsetLeft - newX) + 'px'
    
}



function mouseUp(e){
    document.removeEventListener('mousemove', mouseMove)    
    card.style.zIndex -= 10;
}

}
