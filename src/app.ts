import "./styles/style.css";
import animateGreeting from "./ts/GreetingAnimation";
import {setUpCustomCursor} from "./ts/cursor";

function init(){
    // const app = document.getElementById("#app") as HTMLDivElement;

    setUpCustomCursor();

    const greetingEl = document.getElementById("greeting") as HTMLDivElement;
    const drwwEl = document.getElementById("drww") as HTMLSpanElement;

    // this changes only styles
    animateGreeting(greetingEl, drwwEl);
}  

init()

