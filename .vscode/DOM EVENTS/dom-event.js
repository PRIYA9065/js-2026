/*
1. Elements properties
2. DOM manipulation (create, update. delete nodes from dom events)
DOM events
*/

const input = document.querySelector("input"); // it will give very first input element from html
console.log(input);
//Custom attribute are attributes which gives extra information about our element
//Its good to declare custom attribute start with 'data' in front of it. 
console.log(input.type) // gives type of input tag
//to access custom attribute we cant directly access it using . or [""] format to access it 
//FORMAT TO GET CUSTOM ATTRIBUTE 

//attributeValue = element.getAttribute(attributename); //This method is used to get the value of custom attribute

console.log(input.getAttribute("data-rollNumber"));

//to change custom attribute value we use
//input.setAttribute("data-rollNumber", "changed_value");

const bold = document.querySelector("b");
console.log(bold);

//to extract inline style attribute we use to write in camal case
console.log(input.style.borderRadius); //2px as mentioned in html inline styling
console.log(input.style.border); // 2px solid red
//Here style attribute only gives value of inline styling and we rarely use inline styling as we dont what to interrupt in html so we provide either internal or external css

//To get that styling property there is one method on top of window called 'window.getcomputedstyle(target value).whatever value you want'


//classList => property avaible on all the HTML elements
//If we have many class name for single element and we want to extract or change class name it may need more so many string manipulations so we use 'classList'

console.log(input.classList); //DOMTokenList(3) ['temp', 'one', 'two', value: 'temp one two']
console.log(bold.classList.length); //3

/**
 * classList property HTML element objects is handy property used to do className manipulations easily.
 * 1. classList.contains("value to be checked") => boolean value
 * 2. add("newclassName", "newclassName") => add new class name
 * 3. remove("className to be remove1", "className to be remove2") => removes an existing class from an element and also as we delete class name css property also removed after class deletion
 * 4. toggle("class name") => toggles the class name from the element(If class name is there then remove if not their then add it)
 */





/**
 * innerText, innerHTML, innerContent
 */

//eg.
const container = document.getElementsByClassName("container")[0];
//We use indexing while we extract element using classname as it returns collections of array or list where there might be possibility having more
//elements with same class name so using indexing we extract whichever we want

