const quiz=[
{q:"Which animal can sleep standing up?",o:["Dog","Cow","Horse","Elephant"],a:2},
{q:"What is the only food that never spoils?",o:["Rice","Chocolate","Honey","Salt"],a:2},
{q:"Bananas glow under UV light in which color?",o:["Blue","Purple","White","Green"],a:0},
{q:"Which planet has the most moons?",o:["Earth","Mars","Jupiter","Venus"],a:2},
{q:"What do octopuses have three of?",o:["Hearts","Brains","Eyes","Arms"],a:0},
{q:"Which country invented paper?",o:["India","Egypt","China","Greece"],a:2},
{q:"What is the strongest muscle in the human body?",o:["Arm","Leg","Jaw","Back"],a:2}
]

let index=0
let score=0
let selected=null
let userAnswers=[]

function loadQuestion(){
const q=quiz[index]
document.getElementById("question").textContent=q.q
const opt=document.getElementById("options")
opt.innerHTML=""
q.o.forEach((item,i)=>{
opt.innerHTML+=`
<div class="list-group-item option" onclick="selectOption(${i})">${item}</div>`
})
document.getElementById("progressBar").style.width=`${((index+1)/quiz.length)*100}%`
selected=null
}

function selectOption(i){
selected=i
document.querySelectorAll(".option").forEach((el,idx)=>{
el.classList.toggle("active",idx===i)
})
}

function nextQuestion(){
if(selected===null)return
userAnswers.push(selected)
if(selected===quiz[index].a)score++
index++
if(index<quiz.length){
loadQuestion()
}else{
showResult()
}
}

function showResult(){
document.getElementById("quizBox").classList.add("d-none")
document.getElementById("resultBox").classList.remove("d-none")
document.getElementById("score").textContent=`${score} / ${quiz.length}`

const ansBox=document.getElementById("answers")
ansBox.innerHTML=""

quiz.forEach((q,i)=>{
const correct=q.o[q.a]
const user=q.o[userAnswers[i]]
const isCorrect=q.a===userAnswers[i]

ansBox.innerHTML+=`
<div class="answer-card">
<p class="fw-bold">${i+1}. ${q.q}</p>
<p>Your Answer:
<span class="${isCorrect?'text-success':'text-danger'}">${user}</span>
</p>
<p>Correct Answer: <span class="text-success">${correct}</span></p>
</div>
`
})
}

loadQuestion()
