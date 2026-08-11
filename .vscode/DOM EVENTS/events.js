/**
 * EVENTS IN JS
 * click, scroll, doubleclick, mouseover(hover), mousenter, mouseleave, keydown, keyup, submitting a form, input change, focus, blur, mousedown,
 * drag, dragstart, dragend, drop, mousedown
 * 
 * Event Listener = event listener is what the piece of javascript code that gets executed upon making an event
 */

function onclickbtn(){
    // let container = document.querySelector(".container");
    // //container.classList.add("cls");
    // container.classList.toggle("cls");

    // const para = document.querySelector("p");
    // para.innerText = "paragraph";
    console.log("added in html page");
}
//manually we can't add 2 events to single elements so we use other method called 'addEventListener'
//for every HTML element object we can use add event listener
//AddEventListener takes 2 parameters 1) event type 2) listener function
// const btn = document.getElementById("btn");
// btn.addEventListener("click", function() {
//     console.log("added add event listener 1");
// })

// btn.addEventListener("click", function(){
//     console.log("added add event listener 2");
// })


//'remove()' method is used to remove any element from DOM tree

//let container = document.querySelector(".container");
//container.remove();



//We can also add new element to our HTML dom tree for that
//1) We have to create that element using 'createElement' and passing name of tag as string


//Bubbling and Capturing phase understanding
const container = document.querySelector("div");
let newElement = document.createElement("i");
console.log(newElement);
//Also attach some text in that element
newElement.innerText = "new Element added here";
console.log(newElement);
newElement.className = "cls";
newElement.id = "cls-id";
container.appendChild(newElement); 


const p = document.getElementById("para");
const span = document.getElementById("span");
const btn = document.getElementById("btn");

p.addEventListener("click", () => {
    console.log("Bubbling for para");
})
p.addEventListener("click", () => {
    console.log("Capturing for para");
}, true)

span.addEventListener("click", () => {
    console.log("Bubbling for para");
})
span.addEventListener("click", () => {
    console.log("Capturing for para");
}, true)

btn.addEventListener("click", () => {
    console.log("Bubbling for para");
})
btn.addEventListener("click", () => {
    console.log("Capturing for para");
}, true)