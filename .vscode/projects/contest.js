let quizData = [
  {
    category: "General_Knowledge",
    questions: [
      {
        question: "Who wrote 'To Kill a Mockingbird'?",
        options: [
          "Harper Lee",
          "George Orwell",
          "Jane Austen",
          "F. Scott Fitzgerald",
        ],
        answer: "Harper Lee",
      },
      {
        question: "What is the capital of France?",
        options: ["Berlin", "Madrid", "Paris", "Rome"],
        answer: "Paris",
      },
      // Add more questions...
    ],
  },
  {
    category: "Science",
    questions: [
      {
        question: "What is the chemical symbol for gold?",
        options: ["Au", "Ag", "Fe", "Cu"],
        answer: "Au",
      },
      {
        question: "Who developed the theory of relativity?",
        options: [
          "Isaac Newton",
          "Albert Einstein",
          "Galileo Galilei",
          "Stephen Hawking",
        ],
        answer: "Albert Einstein",
      },
      // Add more questions...
    ],
  },
  // Add more categories...
  {
    category: "History",
    questions: [
      {
        question: "In which year did World War II end?",
        options: ["1943", "1945", "1950", "1939"],
        answer: "1945",
      },
      {
        question: "Who was the first President of the United States?",
        options: [
          "John Adams",
          "George Washington",
          "Thomas Jefferson",
          "James Madison",
        ],
        answer: "George Washington",
      },
      // Add more questions...
    ],
  },
  // Add more categories...
  {
    category: "Mathematics",
    questions: [
      {
        question: "What is the value of π (pi) to two decimal places?",
        options: ["3.14", "2.71", "1.62", "4.20"],
        answer: "3.14",
      },
      {
        question: "What is the square root of 25?",
        options: ["5", "6", "4", "7"],
        answer: "5",
      },
      // Add more math questions...
    ],
  },

  {
    category: "Geography",
    questions: [
      {
        question: "Which is the longest river in the world?",
        options: ["Nile", "Amazon", "Yangtze", "Mississippi"],
        answer: "Amazon",
      },
      {
        question: "What is the capital of Australia?",
        options: ["Sydney", "Melbourne", "Canberra", "Brisbane"],
        answer: "Canberra",
      },
      // Add more geography questions...
    ],
  },
  // Add more categories...
];

//let select questions depending on category user selects 


let categories = quizData.map(item => item.category);

const chipsContainer = document.querySelector("form > .chips");
const popup = document.querySelector(".popup");
const form = document.querySelector(".categories");
const homeSection = document.querySelector(".home");
const questionSection = document.getElementById("question-section");


//function to toggle modal
function toggleModal() {
  if(popup.style.display === "none"){
    popup.style.display = "flex";
  }
  else{
    popup.style.display = "none";
  }
}

//For Explaining purpose
// {
//     category: "History",
//     questions: [
//       {
//         question: "In which year did World War II end?",
//         options: ["1943", "1945", "1950", "1939"],
//         answer: "1945",
//       },
//       {
//         question: "Who was the first President of the United States?",
//         options: [
//           "John Adams",
//           "George Washington",
//           "Thomas Jefferson",
//           "James Madison",
//         ],
//         answer: "George Washington",
//       },
//       // Add more questions...
//     ],
//   },

//Iteration on all categories of quizData
categories.forEach((category) => {
    // <!-- <div class="chip">
    //                     <input type="checkbox" value="caterory1" id="category1">
    //                     <label for="category1">
    //                         <span>Category1</span>
    //                         <span>&times</span>
    //                     </label>
    //                 </div> -->
    const chip = document.createElement("div");
    chip.className = "chip";
    chip.innerHTML = `<input type="checkbox" value=${category} id=${category}>
                      <label for=${category}><span>${category.replace('_', ' ')}</span>
                      </label>`;
    chipsContainer.appendChild(chip);
})

let selectedList = [];
form.addEventListener("submit", (e) => {
  e.preventDefault();
  // console.log(e.target);
  //extract values of input

  const inputList = document.querySelectorAll(".categories input");
  for(let i = 0; i < inputList.length; i++){
    // console.log(inputList[i]);
    if(inputList[i].checked){
      selectedList.push(inputList[i].value);
    }
  }

  //For this whole code from inputList we have alternate simple code i.e.

  //let selectedList = Array.from(document.querySelectorAll(".categories input:checked")).map(input => input.value)
  //which stores the catagories we have checked i.e. selected
  if(selectedList.length < 3){
    alert("please select at least 3");
  }
  else{
    //Start quiz
    toggleModal();
    openQuestionSection();
  }
})

function openQuestionSection(){
  //fill the question as per the categories
  homeSection.style.display = "none";
  let selectedCategoriesOject = quizData.filter(item => {
    return Boolean(selectedList.find(cat => cat === item.category));
  })

  console.log(selectedCategoriesOject); //This gives the array of list of selected question category

  selectedCategoriesOject.forEach(selectedCategory => {
    questions.push(...selectedCategory.questions);
  })

  //And for all this code we have inbuild function in js called includes
  /*let selectedCategoriesOject = quizData.filter(item => 
    selectedList.includes(item.category)
  );


  This is what stored in selectedCategoriesObject

  selectedCategoriesOject = [
  {
    category: "Science",
    questions: [
      { question: "What is the chemical symbol for gold?", ... },
      { question: "Who developed the theory of relativity?", ... }
    ]
  },
  {
    category: "History",
    questions: [
      { question: "In which year did World War II end?", ... },
      { question: "Who was the first President of the United States?", ... }
    ]
  }
];


  */
  console.log(questions);
/*
This is question
  0
: 
{question: "Who wrote 'To Kill a Mockingbird'?", options: Array(4), answer: 'Harper Lee'}
1
: 
{question: 'What is the capital of France?', options: Array(4), answer: 'Paris'}
2
: 
{question: 'What is the chemical symbol for gold?', options: Array(4), answer: 'Au'}
3
: 
{question: 'Who developed the theory of relativity?', options: Array(4), answer: 'Albert Einstein'}
4
: 
{question: 'In which year did World War II end?', options: Array(4), answer: '1945'}
5
: 
{question: 'Who was the first President of the United States?', options: Array(4), answer: 'George Washington'}
length
: 
6
[[Prototype]]
: 
Array(0)

*/

  activeQuestionIndex = 0;
  applyQuestionDetails();
  questionSection.style.display = "block";
}