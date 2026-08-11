let questions = [];
let activeQuestionIndex = -1;
let answers = [];

const questionTitle = document.getElementById("question-title")
const optionInputs = document.querySelectorAll("#options input");
// console.log(optionInputs);//It gives all four inputs we hva extracted using option inputs 
// for(let i = 0; i < optionInputs.length; i++){
//     console.log(optionInputs[i]); //gives each inputs
// }
const optionLabels = document.querySelectorAll("#options label");


//questioms = [ , , , , ]
function applyQuestionDetails(){
    //this function applies the data of a question to the UI
    let activeQuestion = questions[activeQuestionIndex];

    /**
     * Every avtiveQuestion will look like this
     * 
     * {
     *  question: "what is the capital of France",
     *  options: ["Berlin", "Madrid", "Paris", "Rome"],
     *  answer: "Paris"
     * }
     */

    questionTitle.innerText = activeQuestion.question;
    // console.log(activeQuestion.question); 
    for(let i = 0; i < optionInputs.length; i++){
        optionInputs[i].value = activeQuestion.options[i];
        optionLabels[i].innerText = activeQuestion.options[i];
    }
    
}

function previous(){
    if(activeQuestionIndex === 0){
        alert("This is first question..");
    }
    else{
        activeQuestionIndex--;
        applyQuestionDetails();
    }
}

function next(){
 if(activeQuestionIndex === questions.length - 1){
    scoredValue();
 }
 else{
    activeQuestionIndex++;
    applyQuestionDetails();
 }
}