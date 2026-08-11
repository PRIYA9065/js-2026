let source = document.querySelector(".source");
let destination = document.querySelector(".destination");

//Whenever we drag element 'dragstart' event is triggered
    source.addEventListener("dragstart", ()=> {
        //console.log("drag event started");
        destination.style.marginTop= "5px";
    })

    // //This event is triggered when we leave dragged item and when it reaches to its original position 'dragend' event triggered
    // source.addEventListener("dragend", () => {
    //     console.log("drag event ended");
    // })

    // //This event continuesly triggered when some element enter the container along with mouse pointer
    destination.addEventListener("dragenter", () => {
        destination.style.border = "2px dotted grey"
        destination.style.transform = "scale(1.02)";
        // console.log("some drag element enter the container");
    })

    // //This element triggered when element leave the container
    destination.addEventListener("dragleave", () => {
        destination.style.border = "2px solid grey";

        destination.style.transform = "scale(1)";
        console.log("some drag element leave here");
    })

    // //This event triggered when some element is on top of the container where dragover event is attached
    // destination.addEventListener("dragover", (e) => {
    //     e.preventDefault();
    //     console.log("some drag element dragged over the container");
    // })


    // //DROP EVENT
    // destination.addEventListener("drop", () => {
    //     console.log("Drop event triggered");
    // })

//By default event before 'drop' event i.e. 'drag over' event prevent the execution drop event
//to prevent this behavior we use 'event' object and use preventDefault() to stop default behavior

//When 'dragleave' and 'drop' event present both either 'dragleave' or 'drop' event triggered not both event triggered at the time
//If we drop then drop event triggered else dragleave event triggered when we leave container without dropping element

//As per our example we attached styling to 'dragleave' event and not in 'drop' so if we drop element in container its styling remains same


//know we have to 'drop' element so we need to write logic
//To make 'drop' event work 'dragover' event is mandatory

destination.addEventListener("dragover", (e) => {
    e.preventDefault();
    console.log("some drag element dragged over the container");
})


 destination.addEventListener("drop", (e) => {
    destination.style.border = "2px solid grey"
    destination.style.transform = "scale(1)";
    destination.appendChild(source);
 })