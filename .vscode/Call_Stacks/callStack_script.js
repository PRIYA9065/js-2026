let say = "Call Stack and Execution.";
//In js who is running js code == Javascript engine
//In chrome we have V8 internal engine to run js.
// Javascript engine has many internal components one of it is CALLSTACK ==> manages the execution of js

//Nested function to understand callstack => stack follow LIFO 
// let a = 20;
// function callme(x, y){
//     let fun = (m, n) => {
//         console.log(m * n); //800
//     }
//     let r = fun(x + y, x - y);//value of r is undefined as fun function does not return anything;
//     return r;
// }
// let value = callme(30, 10);
// console.log(value);

//SCOPE AND SCOPE CHAIN
//Scope is the area of region where variable is accessible is called scope of the area
//If the variable is not present in one container, the searching happens for that variable in its lexical parent
//lexical parent means that container where that function is born

// let a = 10;
// function callme(){
//     let a = 20;
//     function callme1(){
//         let a = 30;
//         console.log(a + b); // 99 + 30 = 129 as it searches in its scope if the value is available then it takes if not then it checks in its lexical parent
//     }
//     callme1();
// }
// let b = 99;
// callme();
// console.log(a, b);// 10 99 if b is not defined then throws not defined error
// console.log(a, c)//10 undefined
// var c = 10;//If variable is initialized with 'var' keyword and we tried to access it before initialization then it doesn't throw any error just it prints 'undifned'


//............HOISTING...........//

//Primitive and non-primitive data types
//Primitive data types are also called as simple data types
//RAM has two parts 1) Heap 2) Stack
//Heap memory is larger than stack when we create variable it is completely depends on runtime environment where to store that variable either in stack or heap
//Also creation of data and accessing data in heap memory takes more delay than data in stack memory

//Primitive data type : data type which we store in stack memory is called primitive data type. eg. Number, boolean, undefined, strings
//Non-primitive data type : data type which we store in heap memory is called non-primitive. eg. Object, Function



// function mutate(a, b){
//     a = 100;
//     //b = 99;//if we use it like this it just replace address of heap memory to this random variable
//     b[0] = 1;//as we updated array b to other data type so b is no more array in this context thats why it gives undefined
//     //console.log(b[1]);//undefined
//     //console.log(a, b);
// }
// let x = 199, y = [10, 45];
// mutate(x, y);
// console.log(x, y);//199, 1, 45

// here mutate x = 199 and y = #400(memory address of heap where array is stored) when we call mutate function with two parameter it update a = 100 in its local context
//and b[0] which refered to the memory address where array is stored directly make changes in heap thats why it then updated when we try to print arr in global context

//.....HOISTING........//
//Hoisting means initialization of variables with some data
// Hoisting means shifting the scope of the varible one step upwords

/*i.  Creation Phase : scan every line in that context and then variable is initialized by some data)
* ii. Execution Phase : Code get executed line by line
*/

//1) Partial hoisting - Initialisation of data with undefined variable eg. happened with var keyword
//2) Full hoistong - Initialisation of data with complete value eg. function
//During creation phase variables with let and const keyword goes to the TEMPORAL DEATH ZONE(TDZ) i.e. we cant access these values before initialization

//eg of full hoisting - 

// console.log(a);// gives complete function
// console.log(a()) //undefined
// function a(){
//     console.log("Full Hoisting"); //Full Hoisting
// }

// function callme(){
//     return a;
//     function a(){
//         console.log("a");
//     }
// }
// let r = callme();//return function as full hoisting happened and 'a' refered to heap memory address as it contains function which is non primitive
// console.log(r);


//.....CLOSURES........//
//The way function is binded to its lexical parent or lexical environment is called as closeres.

// function callme(){
//     let a = 20;
//     return () => {
//         console.log(a + b);
//     };
// }

// let a = 100, b = 200;
// let result = callme();
// result();
//This is an simple example of closure as we understand it in callstack
//In this Even though context is removed from callstack we are returning array which is binded to its lexical parent

// function multiplyby(arg){
//     return (number) => {
//         return arg * number;
//     }
// }
// let multi = multiplyby(2);//here 2 is captured at the place of arg
//console.log("Type of : " + typeof multi + " Multi " + multi); // typeof is function and value stored at multy is returned function
// //If we call multi(5) with argument 5 number is gonna capture 5 and return arg * number i.e. 2 * 5
//console.log(multi(5));

//this whole lines of code we write in single statement 
// function multiplyby(arg){
//     return (number) => {
//         return arg * number;
//     }
// }
// console.log(multiplyby(2)(5)); //return 10

//JS CURRYING

// function curriedMultiply(a) {
//     return function(b) {
//         return function(c, d) {
//             return a * b * c * d;
//         };
//     };
// }
// let result = curriedMultiply(2)(3)(9, 2);
// console.log(result);

//console.log(window);
//WINDOW - window object can extract the information of webpage or window and can also interact with other APIs present inside the system to extract physical location eg bluethoth connected or not
// console.log(this); //It also gives the same output as printing window object
// console.log(window === this); //gives 'TRUE'

//eg
// var a = 10;
// function aa(){
//     console.log("function");
// }
// let aaa = "aaa";
// const aaaa = "aaaa";
//console.log(window); //when we print window object it also includes variables declared with var and named function keywords.
//Variables declared with let and const are not included in window object


//.......THIS KEYWORD........//
// This keyword is same as window object when we invoke this keyword it points to its parent function
// let user = {
//     name : "abc",
//     user : "xyz",
//     print : function(){
//         console.log(this);
//     }
// }

// user.print(); //It is gonna print the whole user object as this keyword refering to the object which invokes it and we are invoking this keyword inside 'user' object
//'this' keyword is keywoed in js which behaves differently depending on the where you are utilising it
//
// //     this
// //      |
//      _______________________________
//      |                              |
//      global                       local
//   (this === window)                 |
//                       _____________________________________________________
//                       |                                                    |
//                 named/reg fun                                        arrow fun
//           (this keyword referece to the object which invokes it.)   (This keyword is not defined) 

//other example is here

/*let user = {
    name : "abc",
    user : "xyz",
    print : function(){
        console.log(this);
    }
}

// let r = user.print; // Here we are assigning the user print function to r variable
// r(); // as we are calling r function in global so it is stored in global object
//That why this time 'this' keyword is pointing to window object

*/

/*let user = {
    name : "Hello",
    print1 : function(){
        console.log(this);
        function print2(){
            console.log(this);//WINDOW object as when we call print2 function theres no object calling that function so it refers to global obj
        }
        print2();
    }
}
let r = user.print1; 
console.log(r()); //WINDOW as it also have no object in front of it so it refers global object
// if we do like user.print1() //then this keyword refers to user object as it is its parent obj
*/




//this keyword in arrow function
// let user = {
//     name : "hi",
//     print : () => {
//         console.log(this);
//     }
// }
// user.print(); // window




//other example to explain arrow function
//In arrow function this keyword is not defined so when we try to access this keyword it searches it in its lexical parent

// let user = {
//     name : "hi",
//     print : function () {
//         console.log(this); //user object
//         let print2 = () => {
//             console.log(this);//as this is not defined in arrow fun it searches in lexical parent which refers to user obj so this = user obj
//         }
//         print2();
//     }
// }
// user.print();

// let user = {
//     name : "hi",
//     print : function () {
//         console.log(this); //window object as we individually invoke it
//         let print2 = () => {
//             console.log(this);//as this is not defined in arrow fun it searches in lexical parent which refers to user obj so this = window obj
//         }
//         print2();
//     }
// }
// let r = user.print;
// r();

//SORT METHOD
//SORT method is used to sort strings in js when we use sort method directly or integer array it won't work
//So, basically SORT method is HOF which takes callback as another function

//let arr = [11, 44, 12, 42, 90];
//manual code to explain sorting of integer array
// arr.sort((a, b) => {
//     if(a > b){
//         //if we want 'b' before 'a'
//         return +1;
//     }
//     else if(a < b){
//         //if we want 'a' before 'b'
//         return -1;
//     }
//     else{
//         return 0;
//     }
// })

// console.log(arr);


//function takes two argument 'a' and 'b'
// arr.sort((a, b) => {
//     return a - b;
// });
// console.log(arr);
//When compare function returns -ve value then 'a' comes before 'b' in the final output
//When compare function returns +ve value then 'b' comes before 'a' in the final output

                    //TODO : Sort the below in deceasing array based on users age.

                    /*let users = [
                        {
                            name : "abc",
                            age : 22,
                        },
                        {
                            name : 'xyz',
                            age : 99,
                        },
                        {
                            name : 'ccc',
                            age : 100,
                        }
                    ];
                    users.sort((a , b) => {
                        return b.age - a.age;
                    })
                    console.log(users);
                    */

                // function dosomething(fn){
                //     //fn();
                //     setTimeout(() => { 
                //         console.log("Hello here we are after set time out");
                //         console.log(fn());//If we write as this fn function captures return value i.e. 10
                //     }, 3000);
                // }

                // dosomething(function (){
                //     console.log("function passed as callback");
                //     return 10;
                // })

                // output : Hello here we are after set time out
                //          function passed as callback
                //As we are passing fun as callback while invoking dosomething fun which captured by fn and then we are calling that fn in set time out after 3 sec 
                //so first console statement executes after fn value executes;

//MATH.RANDOM NUMBER
//Math.random = returns a number range (0, 1);
//console.log(Math.round(65.9)) => 66
//console.log(parseInt(65.9)) => 65


//String.fromCharCode(Value or number whose ascii we want);
// eg. String.fromCharCode((97)) => 'a'
 

//.........SPREAD OPERATOR..........//
// let a = [1, 2, 3];
// let b = a;
// b[0] = 99;
// console.log(a); // [99, 2, 3]
// console.log(b); // [99, 2, 3]
//As we are assigning memory address of a to b so it modifies value in both places

// If we dont want to modify it in 'a' we may use slice operator. This is one way to copy data but takes some time like n time to iterate
// let a = [1, 2, 3];
// let b = a.slice();
// console.log(b);
// b[0] = 88;
// console.log(a); //[1, 2, 3]
// console.log(b); //[88, 2, 3]
// console.log(a[0] + " " + b[0]); //1 88

//SPREAD OPERATOR(...) : SPREAD operator is build in operator that's going to utilize some effective algorithms internally to spread the data or tp create a
//                  copy of existing one.
// let arr = [10, 20, 30];
// let b = [1, 2, 3, 4, 5];
// // If we want value of arr in b at index 2
// b = [1, 2, ...arr, 4, 5];
// console.log(b); //[1, 2, 10, 20, 30, 4, 5]

// let a = [1, 2, 3];
// let b = [...a]; //[1, 2, 3] copy of a
// console.log(a == b);//false
// console.log(a === b); //false

//USECASE OF SPREAD OPERATOR
    // function arr(a, b, c){
    //     //a = 10, b = 20, c = 30
    //     console.log(a, b, c);
    // }
    // arr(10, 20, 30);

    // //lets consider for some reason if values are present in arr
    // function arr(a, b, c){
    //     //a = [10, 20, 30] , b = undefined, c = undefined to resolve this problem we use spread operator while calling function
    //     console.log(a, b, c); 
    // }
    // let x = [10, 20, 30];
    // arr(x); //[10, 20, 30] undefined undefined
    // arr(...x);// 10 20 30

//SPREAD OPERATOR on object
    // let user = {name : "abc" , age : 20};
    // let student = {name : "abc", age : 20, rollNo : 222222};
    // //here name and age property of student is same as student So, instead typing we directly use values by using 'spread operator'
    // let spread_used = {...user, rollNo : 11111};
    // console.log(spread_used); //{name: 'abc', age: 20, rollNo: 11111}

//SPREAD OPERATOR on strings
//When we use spread opeator in front of string it seperates all the characters of a string, eg
    // let string = "Hello!";
    // console.log(..."hiii");   // h i i i
    // console.log(...string);   // H e l l o !
    // console.log([...string]); // ['H', 'e', 'l', 'l', 'o', '!']

//.............DESTRUCTURING..............//
//DESTRUCTURING means extracting whatever we want from array or object
//Destructuring is used optimally for those who have few elements in array or object. eg.
    // let arr = [1, 3, 5];
    // //if want to assign some array value to an integer we use it like
    // // let a = arr[0], b = arr[1]; // a = 1 b = 3
    // // let [a, b] = arr;
    // // in js we have additional feature called destructuring that structure represents as 'a' = 1 and 'b' = 3 , but if we want 'b' to get value as 5 and 'a' as 3
    // let [, a, b] = arr;
    // console.log(a, b); // 3 5

//destructuring object
//For destructuring object we use same as array destructuring but instead of [] braces we use {} braces and to extract value we passed same key name to get that value
// let obj = { username : "abc", rollNo : 12};
    // let {username} = obj;
    // console.log(username); //abc

//If we dont want to use same username then we pass alias name seperated by : (colon) so we extract that using alias name after that
//we are unable to extact value using that original key name
    //  let {username : user} = obj;
    //  //console.log(username); //username is not defined as after changing name using alias name we are no more able to use original key name
    //  console.log(user); //abc
    //  let {username} = obj;
    //  console.log(username); //abc

//Multiple destructuring
// let arr = [10, [100, 2], 30];
// let [, [a] ] = arr;
// console.log(a); //100


//objects
        // let user = {
        //     name : "sweta",
        //     address : {
        //         city : "hyderabad",
        //         pin : 123456
        //     },
        //     something : { 
        //         some : "is here",
        //         mob : 980784
        //     }
        // };

        // let { address : { city } } = user;
        // console.log(city) // hyderabad
        // let{ address : { pin}} = user;
        // console.log(pin) // 123456

        // let {something : { some } } = user;
        // console.log(some); // is here
        // let {something : { mob } } = user;
        // console.log(mob); // 980784

//eg.
//Here in this function we want to print name and passing whole obj as argument.
// function printName(obj){
//     console.log(obj.username); // abc
// }
// printName({username : "abc", age : 22, rollNo : 12});

// //But using destructuring we only pass required parameter which we have to pass in an function 
// function printAge({age}){
//     console.log(age); //22
// }
// printAge({username : "abc", age : 22, rollNo : 12});





//.....................JSON(JAVASCRIPT OBJECT NOTATION)............................//






//......................DOM(DOCUMENT OBJECT MODEL)................................//