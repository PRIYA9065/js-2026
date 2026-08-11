console.log("hello");
//in js array we can add element at any positon in an array using inbuild array methods
//first - PUSH METHOD - push method is used to add elements at the end of the array
// In all these push, pop, shift, unshift we are updating the original array
                //PUSH METHOD
//  let  nums = [1, 2, 3, 4, 5];
//  console.log(nums.length);
//  let return_value_check = nums.push(7, "pushed_element");
//  console.log(return_value_check); // PUSH method return length of an updated array;
//  console.log(nums.length);

                //UNSHIFT METHOD
// UNSHIFT method is used to add elements at the start of an array.
// let nums = [1, 2, 3, 4, 5];
// console.log(nums);
// let return_value_check = nums.unshift(99);//we can pass as many elements we want to pass
// console.log(return_value_check); // unshift method also return the length of an updated array;
// console.log(nums);

                //POP METHOD
//POP method is used to remove elements from the end of an array.
// let nums = [1, 2, 3, 4, 5];
// console.log(nums);
// let return_value_check = nums.pop();
// console.log(return_value_check); // pop method return the deleted element from the start;
// console.log(nums);

                //SHIFT METHOD
//SHIFT method is used to remove elements from the start of an array.
// let nums = [1, 2, 3, 4, 5];
// console.log(nums);
// let return_value_check = nums.shift(); // return the removed element from the start;
// console.log(return_value_check);
// console.log(nums);

                //SPLICE METHOD
//SPLICE method can add or delete any element from an array. and it modifies the original array
// let nums = [10, 20, 30, 40, 50]; //If we want to delete element 30 and 40;
// console.log(nums);
// let deleted_element = nums.splice(2, 2); // first element is the index of number which we want to delete and second one is the count of number we wanted to delete
// console.log("deleted elements : " + deleted_element); // splice method return an array of deleted elements
// console.log("Nums : " + nums);

//NOW SPLICE method to add elements in an array. for adding elements to an array we have to pass 3 arguments in splice method
//1. index from where we have to do modification, 
//2. number of elements we have to delete(for adding we dont want to delete so we give value as 0)
//3. all the elements we wanted to add on that index.
// let nums = [1, 2, 3, 4, 5];
// console.log(nums);
// let added_elements = nums.splice(2, 0, 8, 9);
// console.log("Added Elements : " +  added_elements); //As splice method always return deleted elements, here we are not deleting anything so it return nothing
// console.log(nums);


//for doing both adding and deletion of elements in arr it adds elements wherever you delete
// let nums = [1,2, 3, 4, 5];
// console.log(nums);
// let adding_deleting = nums.splice(2, 2, 4, 6, 9);
// console.log(adding_deleting);
// console.log(nums);


                            //Q. DELETE THE OFF NUMBERS WITHOUT CREATING OTHER ARRAY

                            // let arr = [10, 3, 2, 8, 13, 12, 17, 15, 20, 23, 24];
                            // for(let i = 0; i < arr.length; ){
                            //     if(arr[i] % 2 == 1){
                            //         arr.splice(i, 1);
                            //     }
                            //     else{
                            //         i++;
                            //     }
                            // }
                            // console.log(arr);

                //SLICE METHOD
//SLICE method does not affect the original array.
//slice method takes 2 arguments 1. starting index 2. Ending index but in slice method ending index is not included so ending index + 1 has to provide to render till desired index
//if we dont pass ending index so it will considered till last index and gives subarray.
// let nums = [1, 2, 3, 4, 5];
// let slice = nums.slice(1, 4);  //It return the subarray from starting index to ending index - 1
// let slice2 = nums.slice(1);
// console.log("Slice : " + slice);
// console.log("Slice 2 : " + slice2);
// console.log(nums);


                //OBJECTS
//In Objects will have key value pairs

// let obj = {
//     name : "Priya",
//     role : "SDE",
// }
//To access data from object we write it as
// console.log(obj["name"]);
// // We also modify our obj values
// obj["name"] = "Priyaaa";
// console.log(obj);
// //other method to extract they is 
// console.log(obj.role);
// //In arrays we have methods to delete or add elements but we donts have all these methods for objects
// //delete obj["name"]; // This method is to used delete key value pair in object;
// console.log(obj);
//To add property in object we have to do this manually
// obj["Salary"] = 80000;
// console.log(obj);


///...............DAY 2...............///
//TEMPLETE STRINGS
//templete string has some special features
//We can dynamically assign value using templete strings
//let n = "10" then this is called string literal, if object is passed then it is called object literal if passed array then called array literal.
//Literal means just direct value

// let name = "Bella";
// let value = `My Friend name is ${name}`;
// console.log(value);


// let str = "abc";
// let str1 = "";
// if(str.length === 4){
//     str1 = `#${str.charAt(1)}${str.charAt(1)}${str.charAt(2)}${str.charAt(2)}${str.charAt(3)}${str.charAt(3)}`;
// }
// else{
//     str1 = `#${str.charAt(0)}${str.charAt(0)}${str.charAt(1)}${str.charAt(1)}${str.charAt(2)}${str.charAt(2)}`;
// }
// console.log(str1);


// //other option :
// let second_str = "#asz";
// let i = second_str.length - 3;
// console.log(`#${second_str.charAt(i)}${second_str.charAt(i)}${second_str.charAt(i + 1)}${second_str.charAt(i +1)}${second_str.charAt(i+2)}${second_str.charAt(i+2)}`)

//FOR UNABLE MULTICURSOR LONG PRESS ALT OPTION AND CLICK ON WHEREVER YOU WANT AND MAC LONG PRESS OPTION
//CTRL + Z AND CTRL + Y FOR UNDO AND REDO

//Comparison between strings fallows lexicographical order.
// console.log(10 < 3);
// console.log(4 > 1);
// console.log("10" < "3");

//ASCII CODE (American standard code for information interchange);
//A = 65 to Z = 90 && a = 97 to z = 122

// let str = "#Abc";
// let i = str.length - 3, isCapital = false;
// let output = "#";
// while(i < str.length){
//     if(str[i].charCodeAt(i) >= 65 && str[i].charCodeAt(i) <= 90){
//         isCapital = true;
//     }
//     output = output + str[i] + str[i];
// }
// if(isCapital){
//     console.log(output.toUpperCase());
// }
// else{
//     console.log(output);
// }

                                //Q. LARGEST SUBARRAY LENGTH WITH NO REAPEATING VALUES.

                                // let arr = [4, 2, 3, 1, 5, 3, 9, 6];
                                // let i = 0, j = 1, map = {};
                                // let max = 1;
                                // map[arr[0]] = 0;
                                // while(j < arr.length){
                                //     let curr = arr[j];
                                //     if(map[curr] !== undefined && map[curr] >= i){
                                //         i = map[curr] + 1;
                                //     }

                                //     map[curr] = j;
                                //     let currLen = j - i + 1;
                                //     if(max < currLen){
                                //         max = currLen;
                                //     }
                                //     j++;
                                // }
                                // console.log(max);

                                // console.log("Let's see!");


//HIGHER ORDER FUNCTIONS....

// Functions contains piece of code which executed when we call a function.
//Function should called using function keyword and function dont have datatype as function itself is datatype;
//Naming convention for function is it starts with $ _ or alpha numeric character and there's no space in between function name;
 
//Function with name is called named function..
// function hello(a, b){
//     //Here a and b is called Parameters
//     console.log(a + b);
// }
// //Here 10 and 20 are Arguments
// hello(10, 20);

//Function without name is called Anonymous function. and the example is here

// let callme = function x(){
//     console.log("X : " + x);
//     console.log("Using this we get name of Named function : which is assigned to callme variable " + arguments.callee.name);
//     console.log("Anonymous function");
//     return 10;
// }

// let result = callme(); //It captures return value from callme function and print it
// console.log(result);



//One another Way to define function is arrow functions 
//In this arrow functions we give round brackets where we pass paramets no need to use function keyword and then arrow notation ==>
    //with no extra space in between otherwise gives error and then curly braces where we write our code.
// let callme = (a, b) => {
//     console.log(a * b);// here printing 300
// }
// let result = callme(100, 3);
// console.log(result); // here arrow function no returning anything thats why undefined is printed as undefined



//...CALLBACKS AND HIGHER ORDER FUNCTIONS

//When a function is passed as an argument to an another function then i.e. called as callback function

// function callme(a){
//     console.log(typeof a);
//     a();
// }

// callme(() => {console.log("Inside Function.")});

// function example(a, b){
//     console.log(typeof a);
//     console.log(typeof b); //So here we call b as callback function
//     b();
// }

// example([1,2,3], () => {console.log("Here we have passed 2 arguments to check..")});//and here also second argument also called as callback function

//Function which returns / takes function is called as Higher Order Functions.
// function callme (){
//     return function(){
//         console.log("Higher Order Function ");
//     }
// }
// let value = callme();
// console.log("Value : " + value);


// function callme(x){
//     x();
// }

// callme(() => {
//     alert("Test It");
// })

//FIRST CLASS FUNCTION
//A function is called as first class function when function is treated as any other variable and pass as any other variable
//In javascript every other function is treated as first class function.

//.......FOR EACH METHOD OF ARRAY.....//

//For Each method takes 3 arguments 1) Element 2) Index 3) Array 
//We are able to write logic for these inbuild functions but reason behind using this complex form where we use callback function is that when it comes
//to entrerprise application in large companies readability is first priority

//For Each return does not return anything
// let arr = [1,2,3];
// let result = arr.forEach((Element, Index, totalArray) => {
//     console.log("For Each Method Used here which execute length number of time of arr");
// })
// console.log("arr : " + arr);
// console.log("Result for ForEach : " + result);   //return undefined



//.......MAP METHOD.......//
//Map method is same as forEach method it takes 3 arguments as Element Index and list
//But forEach method does not return anything i.e. it return undefined
//While Map method returns some other array with a same length and it outputs the the array with returned value

// let arr1 = [1, 2, 3];

// let result1 = arr1.map(function(Element, Index, List) {
//     return Element + Index;
// });

// console.log("Arr1 : " + arr1);
// console.log("Result1 for Map : " + result1);  //return [1, 3, 5] with operations performed on return statement


//Q. Construct another array of same length with double of even values, and triple of odd values;

//let value_arr = [1, 2, 3];


// let arr = value_arr.map(function(i) {
    
//     if(value_arr[i] % 2 == 0){
//         return 2 * i;
//     }
//     else{
//         return 3 * i;
//     }
// });
// console.log(arr);
 

//JUST AN EXAMPLE TO UNDERSTAND HOW TO USE FOREACH METHOD 
//FOR DOING THIS OPERATION USING FOREACH METHOD WE FIRSTLY HAVE TO CREATE OTHER ARRAY AND THEN PUSH ELEMENTS ACCORDING TO THE CONDITION
// value_arr.forEach((element) => {
//     if(element % 2 == 0){
//         console.log(element *= 2);
//     }
//     else{
//         console.log(element *= 3);
//     }
// });
// console.log(value_arr);


//.........FILTER METHOD.......///
//Fitler method is also the same as forEach and Map method the only difference between them are return value
//forEach method returns NOTHING, Map method returns ARRAY OF SAME LENGTH and Filter method returns AN ARRAY AND LENGTH IS DEPENDS ON THE CONDITION as it filter the data according to conditions

// let arr = [2, 4, 5, 7];
// let result = arr.filter((element, index, list) => {
//     return element % 2 === 0;
// })
// console.log(result); //[2, 4]  as it checks condition weather each elements of arr is even if yes then it return true value and then the value is stored in new array created when filter method is used


//.......REDUCE METHOD........///
//Reduce method takes at least 1 argument and atmost 2 arguments first argument is definitely 'CALLBACK FUNCTION' and second argument is optional which
//is intial value
//reduce(() => {}, initialValue);
//reduce method returns the value calculated after all iterations done. It runs length number of time
//As second argument is optional if we do not passed second argument then value for previous(prev means value returned)  is considered 
//as first indexed value as prev and next indexed value as current 
//When we pass second argument then it executes LENGTH NUMBER of time and INDEX starts from 0 and if we skip to pass 2nd argument then it executes LENGTH - 1 number of times and INDEX starts from 1.

// let arr = [4, 5, 3];

// let value = arr.reduce((prev, current, Index) => {
//     console.log("Prev : " + prev + " current : " + current + " Index : " + Index); //As second argument given fun execute for arr.length number of times;
//     return prev + current; // 19
// }, 7);

// console.log(value);

// let arr1 = [4, 5, 3];

// let value1 = arr1.reduce((prev, current, Index) => {
//     console.log("Prev : " + prev + " current : " + current + " Index : " + Index); //As second argument skipped fun execute for arr.length - 1 number of times;
//     return prev + current; // 12
// });

// console.log(value1);


//.............STRING..........//
//length property is used to get total number of characters in string
//Strings in js are IMMUTABLE means we cannot modify it once declared, also strings are HETEROGENEOUS in nature
//str.charCodeAt(index) is used to get ASCII value of an character.
//If we have ASCII value and we want to get CHARACTER we use 'String.fromCharCode(ASCII code number)' String is function which is globally available;
//STRING -> ASCII CODE = .CharCodeAt(index)
//ASCII CODE -> STRING = String.fromCharCode(ascii_value);

//JOIN METHOD
//JOIN method is used to join all the elements of an array with 'delimiter'
//It returns an string by joining all the elements of an array with delimiter;
// let arr = [2, 4, 7, 9];
// let result = arr.join(",");
//                      //This is called delimeter
// console.log(result);//2,4,7,9
// let result1 = arr.join("%");
// console.log(result1);//2%4%7%9
// console.log(typeof result1);

// //SPLIT METHOD
// //SPLIT method returns an array where delimiters are used
//  let str = "a.v.f.d.g.r";
//  let result_str = str.split(".");
//  console.log(result_str); //['a', 'v', 'f', 'd', 'g', 'r']
 
//  let str1 = "acc,hel,lo,so;do,it"; //so here we might get some different seperators
//  console.log(str1.split(/,|;/)); //Split a string into substrings using the specified separator and return them as an array.
 //['acc', 'hel', 'lo', 'so', 'do', 'it']

 //for in loop(keys) and for of loop(values)
//  let arr = [4, 6, 9];
//  for(let i in arr){
//     console.log(i); // 0, 1, 2
//  }
//  for(let i of arr){
//     console.log(i); //4 6 9
//  }

//  let obj = {
//     username : "john",
//     lastname : "ali",
//     town : "los Angeles"
//  }
//  for(let i in obj){
//     console.log(i); //username, lastname, town
//  }
//  for(let i of obj){
//     console.log(i);//OBJ NOT ITERABLE error because obj is unordered so it throws an error for of loop not used on obj
//  }


let obj_of_number = {
    4 : "abc",
    2 : "mno",
    3 : "xyz"
}

for(let i in obj_of_number){
    console.log(i);// 2 3 4 gives key values in sorted manner
}
//DEFAULT ARGUMENT OF FUNCTION
// function fun(a, b = 1){
//    console.log(a + b); // 11 
// }
// fun(10, 10);//20
// fun(10);//11 Here we call function with only one argument so 'b' will capture default value if we call fun with both arguments then default value will be ignored
// fun(20, undefined);// 21 Whenever argument get value as undefined it will look for its default value , here default value is 1
