//const input = document.querySelector("input");
/**
 * We have onchange and oninput events
 * onchange event is something which applied on editable elememnts.
 * focus and blur events
 */
// input.addEventListener("change", (event) => {
//     //before focus and after unfocus if there is value change
//     //then onchange event is trigerred.
//     console.log("On change event");
//     console.log(event.target); //return the input element
//     console.log(event.target.type); //text
//     console.log(event.target.placeholder); //username
//     console.log(event.target.value); //123 as value typed in input box

// })

// input.addEventListener("input", () => {
//     //Input event execute everytime when change is made, it doesn't wait to unfocus unlike change event.
//     console.log("On input event");
// })


/**
 * By default button in form is submit button to change it make it exclusively type = button
 * Also form has default behavior i.e. it submits the data to the same page thats why we see 'query parameters' in url
 * The way data is submitted to the same page is called 'query parameters'.
 * So use 'event.preventDefault()' to stop default behavior of an element. 
 */

const form = document.getElementById("test");
form.addEventListener("submit", (event) => {
    event.preventDefault();//Which stops submiting form after clicking submit
    //if we want to get target 
    // console.log(event.target); // form element
    // console.log(event.currentTarget); //form element
    // console.log(event.target === form); //True
    
    //Now if we want to extract username and password of user
    let userObj = {
        username : event.target.uname.value,
        password : event.target.pword.value
    }
    console.log("Username : " + userObj.username + " Password : " + userObj.password);

    //If you want to show an alert message if length of uname or pwd is less than 4
    if(userObj.username.length <= 4 || userObj.password.length <= 4){
        alert("Please enter value values");
    }

    
})

//We can extract value of form element with using 'name' properties value;
// console.log(form.uname.type); //text
// console.log(form.pword.name); //pword

