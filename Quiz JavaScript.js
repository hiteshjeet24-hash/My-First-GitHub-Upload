body{
background-color: #1e293b;
display: flex;
justify-content: centre;
align-items: centre;
height: 100vh;
margin: 0;
color: white;
font-family: sans-serif;
}
.quiz-container{
background: white;
color: #333;
padding: 30px;
border-radius: 15px;
width: 400px;
text-align: centre;
}
.btn{
display: block;
width: 100%;
padding: 100px;
margin: 10px 0;
border: 1px solid #2563eb;
border-radius: 5px;
cursor: pointer;
background: white;
}
#next-btn{
background color: #2563eb;
color: white;
border: none;
padding: 10px 20px;
border-radius: 5px;
cursor: pointer;
}
const question = [
{
Question:"Which language runs in a web device?",
answers:[
{text:"Java" , correct: false},
{text:"C" , correct: false},
{text:"JavaScript" , correct: true}
]
},
{
Question:"What does CSS stand for?",
answers:[
{text:"Computing Style Sheet" , correct: false},
{text:"Cascading Style Sheet" , correct: true},
{text:"Creative Style System" , correct: false}
]
},
{
Question:"Which HTML tag is used to link a JavaScript?",
answers:[
{text:"<js>" , correct: false},
{text:"<script>" , correct: true},
{text:"<javascript>" , correct: false}
]
}
];
const questionElement = document.getElementByid("quetions);
const answerButtons = document.getElementByid("answer-buttons");
comst nextButton = document.getElementByid("next-btn");
let currentQuestionIndex = 0;
let score = 0;
function startQuiz(){
currentQuestionIndex = 0;
score = 0;
nextButton.innerText = "Next Question";
it was 'Restart'
showQuestion();
}
function showQuestion(){
resetState();
let currentQuestion = questions[currentQuestionIndex];
questionElement.innerText = currentquestion.question;
currentQuestion.answers.forEach(answer => {
const button = document.createElement("button");
button.innerText = answer.text;
button.classList.add("btn");
if(answer.correct){
button.dataset.correct = answer.correct;
}
button.addEventListener("click" , selectAnswer);
answerButtons.appendChild(button);
});
}
function resetState(){
nextButton.style.display = "none;
while(answerButtons.firstChild){
answerButtons.removeChild(answerButtons.firstChild);
}
}
function selectAnswer(e){
const selectedBtn = e.target;
const isCorrect = selectedBtn.dataset.correct ==="true";
if(isCorrect){
selectedBtn.style.backgroundColor = "#9aeabc";
score++;
}else{
selectedBtn.style.backgroundColor = "ff9393";
}
Array.from(answerButtons.children).forEach(button => {
button.disabled = true;
if(button.dataset.correct === "true"){
button.style.backgroundColor = "#9aeabc";
}
});
nextButton.style.display = "block";
}
nextButton.addEventListener("click" , () =>{
currentQuestionIndex++;
if(currentQuestionIndex < questions.length){
showQuestion();
}else{
questionElement.innerText = "Quiz Finished! View your score:${score}/${questions.length}";
resetState();
nextButton.innerText = "Play Again";
nextButton.style.display = "block";
nextButton.onclick = () => {location.reload();};
}
});
startQuiz();
