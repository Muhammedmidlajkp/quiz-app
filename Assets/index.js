const qustions = [
    {
        qustion: 'What does CSS stand for?',
        answer : [
            {Text:"Computer Style Sheets", Correct : false},
            {Text:"Creative Style System", Correct : false},
            {Text:"Cascading Style Sheets", Correct : true},
            {Text:"Colorful Style Syntax", Correct : false},
        ]
    },
    {
        qustion: "Which CSS property is used to change the text color of an element?",
        answer: [
            {Text:"background-color", Correct : false},
            {Text:"font-style", Correct : false},
            {Text:"color", Correct : true},
            {Text:"text-align", Correct : false},
        ]
    },
    {
        qustion: "Which property is used to set background color in CSS?",
        answer: [
            {Text:"color", Correct : false},
            {Text:"bg-color", Correct : false},
            {Text:"background-color", Correct : true},
            {Text:"text-background", Correct : false},
        ]
    },
    {
        qustion:"How do you make text bold in CSS?",
        answer:[
            {Text:"font-weight: bold;", Correct : true},
            {Text:"text-weight: bold;", Correct : false},
            {Text:"font: bold;", Correct : false},
            {Text:"text-style: bold;", Correct : false},
        ]
    }
];

const qustionelment = document.getElementById("qustion");
const answerbutton = document.getElementById("answerbtn");
const nextbutton = document.getElementById("next-btn");
const prevbutton = document.getElementById("prev-btn");

let currentqustionindex = 0;
let score = 0;
let userAnswers = new Array(qustions.length).fill(null); // Track if question was answered

function startquiz(){
    currentqustionindex = 0;
    score = 0;
    userAnswers.fill(null);
    nextbutton.innerHTML = "Next";
    showqustion();
}

function showqustion(){
    resetstate();
    let currentqustion = qustions[currentqustionindex];
    let qustionno = currentqustionindex + 1;
    qustionelment.innerHTML = qustionno + ". " + currentqustion.qustion;

    currentqustion.answer.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.Text;
        button.classList.add("btn");
        answerbutton.appendChild(button);
        if (answer.Correct) {
            button.dataset.Correct = answer.Correct;
        }

        // If already answered, disable all buttons
        if (userAnswers[currentqustionindex] !== null) {
            button.disabled = true;
            if (answer.Correct) {
                button.classList.add("correct");
            }
        } else {
            button.addEventListener("click", selectAnswer);
        }
    });

    // Show/hide Previous button
    prevbutton.style.display = currentqustionindex > 0 ? "inline" : "none";

    // If already answered, show next button
    if (userAnswers[currentqustionindex] !== null) {
        nextbutton.style.display = "inline";
        nextbutton.disabled = false;
    } else {
        nextbutton.style.display = "none";
    }
}

function resetstate(){
    nextbutton.style.display = "none";
    while(answerbutton.firstChild){
        answerbutton.removeChild(answerbutton.firstChild);
    }
}

function selectAnswer(e) {
    if (userAnswers[currentqustionindex] !== null) return; // Prevent re-answering

    const selectedbtn = e.target;
    const iscorrect = selectedbtn.dataset.Correct === "true";
    userAnswers[currentqustionindex] = iscorrect;

    if (iscorrect) {
        selectedbtn.classList.add("correct");
        score++;
    } else {
        selectedbtn.classList.add("incorrect");
    }

    Array.from(answerbutton.children).forEach(button => {
        if (button.dataset.Correct === "true") {
            button.classList.add("correct");
        }
        button.disabled = true;
    });

    nextbutton.disabled = false;
    nextbutton.style.display = "inline";
}

function showscore(){
    resetstate();
    qustionelment.innerHTML = `You scored ${score} out of ${qustions.length}!`;
    nextbutton.innerHTML = "Play Again";
    nextbutton.style.display = "block";
    prevbutton.style.display = "none";
}

function handlenextbutton(){
    currentqustionindex++;
    if(currentqustionindex < qustions.length){
        showqustion();
    } else {
        showscore();
    }
}

function handleprevbutton(){
    if(currentqustionindex > 0){
        currentqustionindex--;
        showqustion();
    }
}

nextbutton.addEventListener("click", () => {
    if(currentqustionindex < qustions.length){
        handlenextbutton();
    } else {
        startquiz();
    }
});

prevbutton.addEventListener("click", handleprevbutton);

startquiz();
