// const button = document.getElementById("btn");
// let listener1 = () => {
//     console.log("click listener1");
// }
// let listener2 = () => {
//     console.log("click listener2");
// }

// button.addEventListener("click", listener1);
// button.addEventListener("click", listener2);

// //This gonna trigger both event listener as we added click event listner on clicking the button

// //Just like that we are are able to remove event listener using 'removeEventListener'
// button.removeEventListener("click", listener2);
// //on clicking button we remove listener2 from button element

                    //logic for increment or decrement count

                    //<div class="item">
                    //      <span class="btn" id="dec">-</span>
                    //    <span id = "count">1</span>
                    //    <span class="btn" id="inc">+</span>
                    //</div>

                    // const inc = document.getElementById("inc");
                    // const dec = document.getElementById("dec");
                    // const count = document.getElementById("count");

                    // let total_count = 1;

                    // function updatedcount(argument){
                    //     if((argument === "inc" && total_count === 5) || (argument === "dec" && total_count === 1)){
                    //         alert("Can't go further");
                    //         return ;

                    //     }
                    //     if(argument == "inc"){
                    //         total_count++;
                    //     }
                    //     if(argument == "dec"){
                    //         total_count--;
                    //     }
                    //     count.innerText = total_count;
                    // }
                    // inc.addEventListener("click", () => {
                    //     updatedcount("inc");
                    // })
                    // dec.addEventListener("click", () => {
                    //     updatedcount("dec");
                    // })


let parent = document.getElementById("parent");
let child = document.getElementById("child");
let btn = document.getElementById("btn");

parent.addEventListener("click", (event) => {
    console.log("Clicked orange");
    console.log("Event target : ", event.target);
    console.log( event.currentTarget);
})

child.addEventListener("click", (event) => {
    console.log("Clicked tomato");
    console.log("Event target : ", event.target);
    console.log( event.currentTarget);
})
btn.addEventListener("click", (event) => {
    console.log("Clicked blue");
    console.log("Event target : ", event.target);
    console.log( event.currentTarget);
})

//If we click on blue color then its event listner is propogated also the event listener of its parent, its grandparent its ancestor also executed
//If we make click on some tag then its not informed to its decendent i.e. child only informed to its parents

                            //EVENT LIFECYCLE
/*
 * 1). CAPTURING PHASE :
 *          In capturing phase when click is made it is first informed to its root parent and from there root parent event is propageted 
 *          downward toward that targeted element
 * 2). TARGET PHASE : 
 *          Target phase is what it informs the target element. i.e. target phase is when event reaches target it is called target phase.
 * 3). BUBBLING PHASE : 
 *          When event starts buddling to its parent or ancestors is called bubbling phase.



    //                 \     html    /
    //                  \     |     /
    //                   \   body  / 
    // Capturing phase    \   |   /       Bubbling phase
    //                     \ div /
    //                      \ | /
    //                        p  Target phase


//add Event Listener takes three arguments (event, callback, boolean value);
//if 3rd value is FALSE(Default) Then event triggers into the bubbling phase
//If 3rd argument is TRUE then event triggers into the capturing phase

parent.addEventListener("click", () => {
    console.log("Bubbling phase on parent")
}, false);

parent.addEventListener("click", () => {
    console.log("Capturing phase on parent");
}, true);
child.addEventListener("click", () => {
    console.log("Bubbling phase on child");
}, false);
child.addEventListener("click", () => {
    console.log("Capturing phase on child");
}, true);

//When we give 3rd argument the execution of event listener happens sequentially i.e. first event with 3rd argument as true which is in capturing phase 
//executes first then event for values in bubbling phase executes next.
*/


/*EVENT OBJECT :
    An object passed whenever event listener callback gets executed

    1) event.target = returns the element where event is occured
    2) event.currentTarget = returns the element whose event listener triggered the event(Self)

    In the Capturing phase event propagation will be from 'parent' to 'child'
    In the Bubbling phase event propagation will be from 'child' to 'parent'

    3) event.stopPropagation() = stop propogating events to its parents / children
       say for an example <div id = "parent">
                            <div id = "child">
                            </div>
                          </div>

                          if we click event listener of child which has x1, x2 and x3 i.e. 3 event listener and in x2 we add e.stopPropagation()
                          Then it will not stop self objects propagations it only stops propagation to parent element
                          rest all event listeners of child function is executed only parent nodes event not executed further.

    4) event.stopImmediatePropagation = stop propagation immdiately there
                        Unlike stopPropagation(), in stopImmediatePropagation() when we use it, it immediately stop propagation to next element it 
                        also stops propagation of self listeners 

    submit, input, focus, blur, change, keyup and keydown events(search) - 

*/