
const cursor = document.querySelector(".custom-cursor") as HTMLDivElement;

export function setUpCustomCursor(){
    document.body.addEventListener("mousemove", (event) => {
        cursor.style.left = `${event.clientX}px`;
        cursor.style.top = `${event.clientY}px`;
    });
}

export function changeCursorStyle(faded: boolean){
    if(faded){
        cursor.style.boxShadow = "0px 0px 15px 5px #DEDEDE";
        return;
    }

    cursor.style.boxShadow = "0px 0px 10px 8px white";
    return;
}