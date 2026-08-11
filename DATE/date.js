/**
 * 1. Date API
 * 2. timer handling
 * 3. symbols and BigInt
 */
/**
 * let date = new Date();
        console.log(date);
        console.log(date.getDate());
        console.log(date.getDay());
        console.log(date.getFullYear());
        console.log(date.getMonth());
        console.log(date.getHours());
        console.log(date.getMinutes());
        console.log(date.getSeconds());
        console.log(date.getMilliseconds());
*/

//Date object take instance of specific date, say for an example
//Date(year, month, day, hours, minutes, seconds, milliseconds);
//         let TodaysInstance = new Date(2026, 7, 3, 0, 0, 0);
//         let birthDay = new Date(1999, 10, 5, 4, 44, 444);
// //Fri Nov 05 1999 04:51:24 GMT+0530 (India Standard Time)

// //When we substract two dates it gives difference between two dates in milliseconds
//         console.log(TodaysInstance - birthDay);
// //843937716000 //Milliseconds
//         console.log(parseInt(843937716000) / 1000);
// //843937716 answer in seconds
//         console.log(843937716 / (24 * 60 * 60));
// //9767.79763888889 //Answer in days
//         console.log(9767.79763888889 / 365);
//26.761089421613395 // Answer in year


//eg. to get date api
/**
 * Let say rajesh(London) make post = 10 : 30 pm August 3, 2026
 * 
 * posting instance as per indian time zone 
 * 4 : 00 am august 4, 2026
 * and rahul(India) sees post = 3 : 30 pm august 5, 2026
 */

//epoch time (1 jan 1970) = used as reference now to determine date
//epoch time = The number of seconds for instance from unix time(UTC)
//By default we are provided with default methods

//let d1 = new Date(1970, 0, 3, 10, 30, 0); //Sat Jan 03 1970 10:30:00 GMT+0530 (India Standard Time)
//it is calculated compared from date 1st jan 1970
//console.log(d1);

//Lets calculate difference between two dates
// let birth = new Date(2002, 1, 2, 0, 0, 0, 0);
// let d1 = new Date(2026, 7, 2, 0, 0, 0, 0);

// let difference = d1.getTime() - birth.getTime();
// console.log(difference);


        /**
         * Eg.
         * let d1 = new Date(2026, 7, 1, 0, 0, 0, 0);
         * let d2 = new Date(2026, 7, 2, 0, 0, 0, 0);
         * 
         * let e1 = d1.getTime(); //epoch time of d1
         * let e2 = d2.getTime(); //epoch time of d2
         * 
         * if we do
         * console.log(e2 - e1); // 86400000
         * console.log(86400000 / 1000) //86400 in seconds
         * console.log(86400 / ( 60 * 60)); // 24 hours
         */

//We can also set any property using in build function
//eg. setHour(), setMinutes, setDate()

        // let d1 = new Date(2026, 7, 1, 0, 0, 0, 0);
        // console.log(d1);
/**
 * Sat Aug 01 2026 00:00:00 GMT+0530 (India Standard Time)
d1.setHours(12)
1785565800000
d1
Sat Aug 01 2026 12:00:00 GMT+0530 (India Standard Time)
d1.setTime(99)
99
d1.setTime(1)
1
d1
Thu Jan 01 1970 05:30:00 GMT+0530 (India Standard Time)
d1.setMonth(11)
28857600001
d1
Tue Dec 01 1970 05:30:00 GMT+0530 (India Standard Time)
 */



//....................setTimeout() and SetInterval functions..............//
//setTimeout() function is used to schedule a function after desired amount of time
//setTimeout() is a function which takes two arguments, 1. callback function(regular function or arrow function) and 2. time in milliseconds

                // console.log(1);
                // setTimeout(function() {
                //         console.log(5);
                // }, 3000);
                // console.log(2);
//1 2 5

//Inside js engine we have some other components like callstack, timer, callback Queue, microtask queue, event
//So in callstack how this code executed is 
/**
 *      In first line 1 is printed and control goes to 2nd line where setTimeout() function is there which takes 2 argument 
 *      It is executed in new context as it is function(non primitive) which takes 2 arguments 1.) 'function' which is stores heap address
 * and 2.) is time.
 *      SetTimeout() hand over this function to some other component of js engine i.e. timer also known as schedular
 *      As soon as timer receives a function it starts count down till time
 *      setTimeout() function is just a medium to hand over the function to timer after that it comes out of the context and in global next line of 
 * code is executed
 *      Now till setTimeout() function is running the execution from global context is done but still 'timer' is running , so after execution 'timer'
 * function refers it to 'callback Queue(JOB QUEUE / TASK QUEUE)' (callback queue stores the data which follows first in first out approach (FIFO))
 * 
 * 
 * //After 'timer' function it went to  'callback queue' now when it done there is something called 'event loop' what event loop do is 
 * 'It gives permission to other functions waiting in callback queue to execute when callstack is empty or not executing anything'
 */

        // console.log(1);
        // setTimeout(function() {
        //         console.log(5);
        // }, 1000);
        // console.log(2);
        // let i1 = new Date();
        // for(let i = 0; i < 5 * 10e8; i++){
        //         //2540
        // }
        // console.log(3);
        // let i2 = new Date();
        // console.log(i2 - i1);

//in modern JS instead of new Date() new feature is lauched 'performance.now()'

/**
 * new Date() : relies on the system clock and returns time in integer milliseconds. If an operation takes less than 1 millisecond (e.g., 0.3 ms), 
   new Date() will record 0 or 1, making it useless for quick operations.

 * performance.now() uses the High Resolution Time API. It returns a floating-point number representing milliseconds accurate to fractions of a
   millisecond (down to 5 microseconds in secure contexts, depending on browser mitigation settings).

*/

        // let d1 = new Date();
        // for(let i = 0; i < 10e8; i++) {} 
        // let d2 = new Date();
        // console.log(d2 - d1); // Output: 2844 (not accurate!)

        // let p1 = performance.now();
        // for(let i = 0; i < 10e8; i++) {} 
        // let p2 = performance.now();
        // console.log(p2 - p1); // Output: 3252.7000000011176 (exact execution time)

// console.log(1);
// setTimeout(() => {
//         console.log("settimeout 1");
// }, 2000);

// setTimeout(() => { 
//         console.log("settimeout 2");
// }, 1000);

// console.log(2);
// for(let i = 0; i < 1000; i++){
//         console.log("For loop done");
// }
// console.log(3);

/**
 * output : 
 * 1
 * 2
 * for loop done(1000 times);
 * 3
 * settimeout 2 //as it is registered in callback queue after 2 seconds
 * settimeout 1 //and this is registered in callback queue after 1 second
 * callback queue follows FIFO 
 */

/**
setTimeout();
        const btn = document.getElementById("btn");
        btn.addEventListener("click", () => {
                btn.innerText = "clicked me";
                btn.disabled = true;
                console.log("button disabled for 4 seconds");
                setTimeout(() => {
                        console.log("button unabled after 4 seconds");
                        btn.disabled = false;
                }, 4000);
        })

*/


//setInterval() : It is same as setTimeout() but the only difference is setTimeout() function triggers only once when its time is completed
//                and setInterval() function triggers after alloted time and it continues to trigger forever 
//                To stop this interval we have clearInterval()

// let i = 0;
// setInterval(() => {
//         console.log("set Interval " + i);
// }, 2000);

//eg.

/**const btn = document.getElementById("btn");
btn.addEventListener("click", () => {
        console.log("Button disabled for 5 seconds.");
        btn.disabled = true;
        setTimeout(() => {
                btn.disabled = false;
                btn.innerText = "Click me";
                console.log("Button unabled after 5 seconds");
                clearInterval(intervalId);
        }, 5000);

        let timer = 5;
        let intervalId = setInterval(() => {
                btn.innerText = `Button unable after ${--timer} seconds`;
        }, 1000);
})

*/
//This is an example to explain how setTimeout() and setInterval() function works
//Also we assign variable to 'setInterval()' as setInteval() function always return a unique number in corresponding to that interval and you just stop 
//any interval by passing it into clearInterval() so that we stop its infinite invocation after certain time using 'clearInterval(setInterval name)'

//Similarly you can also stop propogation of setTimout() but only when it is in your hand , once it is hand over to callback queue
// you cant stop its execution

        // let clear = setTimeout(() => { 
        //         console.log("Clear"); //never executed
        // }, 2000);

        // console.log("Id : ", clear); //Id : 1
        // clearTimeout(clear); //here we are killing setTimeout() function using clearTimeout() as it in 'schedular' if it reached to callback queue before 
                                //calling clearTimeout() then it is impossible to stop execution of setTimeout() function


//BigInt and Symbols
//number data type = 64 bits
//2^64 - 1 = maximum allowed value for number data type 
//When we need to deal with large number make use of bigint instead of plain number type by adding 'n' at the end of the number

// let n1 = 54548764521215487845451n;
// let n2 = 48778565542121545454848n;
// console.log(n1 + n2); //103327330063337033300299n

        // let n = BigInt(456451231654845);
        // console.log(typeof n); //bigint

        // //Symbol
        // let s1 = Symbol("Hello"); 
        // console.log(s1);  //Symbol(Hello)
        // let s2 = Symbol("Hello");
        // console.log(s2); //Symbol(Hello)
        // console.log(s1 == s2); //false As symbols are unique
        // console.log(s1 === s2); //false


//Usecase of Symbol
        // function username(){
        //         return{
        //                 name: "Name",
        //                 age : 20,
        //                 salary: 90000,
        //         }
        // }
        // let u2 = username();
        // console.log(u2);
        // console.log(u2.salary); //As all properties are available 

//To make few properties private we use symbol

function username(){
        let key = Symbol("salary");
        let u = {
                name: "Name",
                age : 20,
                [key]: 90000,
        }
        console.log(u[key]); //90000
}
let u2 = username();
console.log(u2); //undefined
console.log(u2.salary);  //not accessible as it is declared using symbol
