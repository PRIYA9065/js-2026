const forward = document.querySelector(".forward");
const backward = document.querySelector(".backward");
const video = document.querySelector("video");
const activeBar = document.querySelector(".active-bar");
const btn = document.querySelector(".play");
const bubble = document.querySelector(".bubble"); //use to attach to bubble which when we move here and there video timing is adjusted


//for video - duration, currentTime, volume, muted : boolean, paused : boolean
forward.addEventListener("click", () => {
    if(video.currentTime + 2 <= video.duration){
        video.currentTime += 2;
    }
});

backward.addEventListener("click", () => {
    if(video.currentTime - 2 <= video.duration){
        video.currentTime -= 2;
    }
});


//By applying eventListener to video object it triggers each interval and it's usage is may be showing progress bar
//We use here 'updatetime' event to show updated time
video.addEventListener("timeupdate", () => {
    //console.log(video.currentTime);
    //To make our progress pass responsive we extract time and then change width of progress bar accordingly
    //To calculate width we use formula
    const width = (video.currentTime / video.duration) * 100;
    //Know set width of the progress by using js
    activeBar.style.width = `${width}%`;
})

btn.addEventListener("click", () => {
    if(video.paused){
        video.play();
        btn.innerText = "pause";
        
    }
    else{
        video.pause();
        btn.innerText = "play_arrow";
    }
})

//Executing function to do movement of bubble by extracting

let intialX;
let finalX;
function mouseDown(e){
    initialX = e.pageX;
    document.addEventListener("mousemove", mouseMove);
    document.addEventListener("mouseup", mouseUp);
}
function mouseMove(e){
    let currentX = e.pageX;
}
function mouseUp(e){
    //remove mousemove and mouseup events
    finalX = e.pageX;
    console.log("initialX : " + intialX + " finalX : " + finalX);
    document.removeEventListener("mousemove", mouseMove);
    document.removeEventListener("mouseup", mouseUp);
}
bubble.addEventListener("mousedown", mouseDown);


