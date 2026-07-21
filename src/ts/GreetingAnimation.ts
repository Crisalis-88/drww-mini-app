import { changeCursorStyle } from "./cursor";

export default function animateGreeting(greetingEl: HTMLDivElement, drwwEl: HTMLSpanElement){
    greetingEl.addEventListener("mousemove", (event) => {
        changeCursorStyle(true);

        greetingEl.style.transition = "1.5s cubic-bezier(0.03, 0.98, 0.052, 0.99)";

        let pos = greetingEl.getBoundingClientRect();

        let x = event.clientX - pos.left;
        let y = event.clientY - pos.top;
    
        let deltaX = pos.width / 2 - x;
        let deltaY = pos.height / 2 - y;
        
        let angleToRotateY = deltaX / 15;
        let angleToRotateX = deltaY / 10;

        drwwEl.style.background = `linear-gradient(${x}deg, rgb(${y + 110} 160 ${y + 110}) 10%, #858bff 90%)`;
        drwwEl.style.backgroundClip = `text`;
    
        if (window.innerWidth < 700){
            return;
        }
        
        greetingEl.style.transform = `rotateY(${angleToRotateY}deg) rotateX(${angleToRotateX}deg) perspective(1000px) scale3d(1, 1, 1) translate3d(0, 0, 0)`
    });

    greetingEl.addEventListener("mouseleave", () => {
        changeCursorStyle(false);
        greetingEl.style.transition = "1.5s"
        console.log("gg")
        greetingEl.style.transform = `rotateY(0deg) rotateX(0deg) translate3d(0, 0, 0)`
    });
}

