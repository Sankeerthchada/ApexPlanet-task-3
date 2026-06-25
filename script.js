const questions = [
{
question:"Which language is used for styling web pages?",
answers:["HTML","CSS","Java","Python"],
correct:"CSS"
},
{
question:"Which method is used to fetch API data?",
answers:["fetch()","getData()","api()","request()"],
correct:"fetch()"
},
{
question:"Which layout system is one dimensional?",
answers:["Grid","Flexbox","Float","Table"],
correct:"Flexbox"
},
{
question:"JavaScript is a ____ language?",
answers:[
"Programming",
"Markup",
"Database",
"Operating"
],
correct:"Programming"
}
];

let currentQuestion = 0;
let score = 0;

const questionEl =
document.getElementById("question");

const answersEl =
document.getElementById("answers");

const nextBtn =
document.getElementById("nextBtn");

const resultEl =
document.getElementById("result");

const progress =
document.getElementById("progress");

function loadQuestion(){

resetState();

let q = questions[currentQuestion];

questionEl.innerText = q.question;

q.answers.forEach(answer => {

const button =
document.createElement("button");

button.innerText = answer;

button.classList.add("answer-btn");

button.addEventListener(
"click",
() => selectAnswer(button, q.correct)
);

answersEl.appendChild(button);

});

updateProgress();
}

function resetState(){
answersEl.innerHTML = "";
}

function selectAnswer(button, correct){

const buttons =
document.querySelectorAll(".answer-btn");

buttons.forEach(btn => {

btn.disabled = true;

if(btn.innerText === correct){
btn.classList.add("correct");
}
});

if(button.innerText !== correct){
button.classList.add("wrong");
}
else{
score++;
}
}

nextBtn.addEventListener("click",()=>{

currentQuestion++;

if(currentQuestion < questions.length){
loadQuestion();
}
else{
showResult();
}
});

function showResult(){

questionEl.innerHTML =
"🎉 Quiz Completed";

answersEl.innerHTML = "";

nextBtn.style.display = "none";

resultEl.innerHTML =
`Your Score: ${score}/${questions.length}
<br><br>
<button onclick="location.reload()">
Restart Quiz
</button>`;
}

function updateProgress(){

let percentage =
(currentQuestion / questions.length) * 100;

progress.style.width =
`${percentage}%`;
}

loadQuestion();


// API SECTION

const jokeBtn =
document.getElementById("jokeBtn");

const joke =
document.getElementById("joke");

const loader =
document.getElementById("loader");

jokeBtn.addEventListener(
"click",
async ()=>{

loader.style.display="block";
joke.innerHTML="";

try{

const response =
await fetch(
"https://official-joke-api.appspot.com/random_joke"
);

const data =
await response.json();

loader.style.display="none";

joke.innerHTML =
`
<strong>${data.setup}</strong>
<br><br>
${data.punchline}
`;

}
catch(error){

loader.style.display="none";

joke.innerHTML =
"Failed to fetch joke.";
}
});