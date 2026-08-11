/*DOM (Document Object Model)
    D => HTML document
    O => javaScript object
    M => model

    Representation of HTML document in JavaScript object format is called DOM.
*/
//API => Application Programming Interface which may be class | function | interface | object That does meaningful tasks.
//HTML documents load in browser => API

/*
1. Basic constructor function
2. DOM (CRUD operations)
3. Element properties
4. Basic events
*/
//Convention : functions starting with capital letter is called constructor function

// function User(){
//     console.log(this);
// }
// User(); //window => When we call it here it simply refers to window object
// new User(); // User {} => When we call function with 'new' operator in front of it declared with first letter as Uppercase Then it creates an
            // empty object in HEAP So we need someone to hold that {} object that's where 'this' keyword referece to {} and prints fun name with empty object

//eg.

    // function Demo(){
    //     let a = 90090;
    //     console.log(this); // Demo {} stored at say #500
    //     this.name = "hello";
    //     this.value = 908990;
    //     console.log(this); //Demo {name: 'hello', value: 908990}
    // }
    // //'new' will create an empty object {}
    // //'new' operator just injects the newly created object reference into the function context

    // let x = new Demo(); //access #500 value i.e. Demo {name: 'hello', value: 908990}
    // console.log(x); //Demo {name: 'hello', value: 908990}

    // //If we create other key value pair it is gonna add there
    // x.onemore = "Key-value pair";
    // console.log(x); // Demo {name: 'hello', value: 908990, onemore: 'Key-value pair'}

    //If we tried this with simple function call then it prints 'UNDEFINED' as we are not returning anything in demo function
    //But when we call a function with 'new' keyword in front of it doesn't matter our function returning anything or not it just captures the value stored in that memory address

//.............................DOM QUERYING...............................//
//DOM Querying means extracting HTML element object from DOM tree
//4 ways to extract HTML elements
//'document' is a web API which is not a part of js but only avaible in browser

//EXTRACTING NODES BY USING ID NAME
let element = document.getElementById("uname"); //it returns the object of that perticular element
console.log(element); // if no some elements with that id then it returns 'null' value

//EXTRACTING NODES BY USING CLASS 
let cls = document.getElementsByClassName("one"); //it returns HTMLCollection list which searches from top to bottom and make list of it , follows DFS(Depth first algorithm)
console.log(cls); //If no such element with that className then it returns '[]' empty list

//EXTRACTING NODES BY USING TAG NAME
let tag = document.getElementsByTagName("b");
console.log(tag);

//EXTRACTING NODES BY USING QUERY SELECTOR
let query = document.querySelector("div > p");
//here we are passing as we used to pass in css selector
//It gives very first element which satisfies the condition to get all elements we use
let queryall = document.querySelectorAll("div > p");
console.log(query);
console.log(queryall);