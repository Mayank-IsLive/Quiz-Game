// Dom Elements 
const startScreen = document.querySelector('#start-screen');
const quizScreen = document.querySelector('#quiz-screen');
const resultScreen = document.querySelector('#result-screen');
const startButton = document.querySelector('#start-btn');
const questionText = document.getElementById('question-text')
const answersContainer = document.getElementById('answers-container')
const currentQuestionSpan = document.getElementById('current-question')
const totalQuestionSpan = document.getElementById('total-questions')
const scoreSpan = document.getElementById('score')
const finalScoreSpan = document.getElementById('final-score')
const maxScoreSpan = document.getElementById('max-score')
const resultMessage = document.getElementById('result-message')
const restartButton = document.getElementById('restart-btn')
const progressBar = document.getElementById('progress');



const quizQuestions = [
    {
        question: "What is the capital of India?",
        answers: [
            { text: "Mumbai", correct: false },
            { text: "Goa", correct: false },
            { text: "Delhi", correct: true },
            { text: "Gujarat", correct: false },
        ]
    },
    {
        question: "Which river is considered the holiest in India?",
        answers: [
            { text: "Yamuna", correct: false },
            { text: "Godavari", correct: false },
            { text: "Ganga", correct: true },
            { text: "Narmada", correct: false },
        ]
    },
    {
        question: "Which city is known as the Pink City of India?",
        answers: [
            { text: "Udaipur", correct: false },
            { text: "Jaipur", correct: true },
            { text: "Jodhpur", correct: false },
            { text: "Bhopal", correct: false },
        ]
    },
    {
        question: "Who is known as the Father of the Nation in India?",
        answers: [
            { text: "Jawaharlal Nehru", correct: false },
            { text: "Mahatma Gandhi", correct: true },
            { text: "Subhas Chandra Bose", correct: false },
            { text: "Bhagat Singh", correct: false },
        ]
    },
    {
        question: "Which is the national animal of India?",
        answers: [
            { text: "Lion", correct: false },
            { text: "Elephant", correct: false },
            { text: "Tiger", correct: true },
            { text: "Leopard", correct: false },
        ]
    },
    {
        question: "Which monument is one of the Seven Wonders of the World and located in India?",
        answers: [
            { text: "Qutub Minar", correct: false },
            { text: "India Gate", correct: false },
            { text: "Taj Mahal", correct: true },
            { text: "Red Fort", correct: false },
        ]
    },
    {
        question: "Which is the national sport traditionally associated with India?",
        answers: [
            { text: "Cricket", correct: false },
            { text: "Football", correct: false },
            { text: "Kabaddi", correct: false },
            { text: "Hockey", correct: true },
        ]
    },
    {
        question: "Which state is famous for backwaters and houseboats?",
        answers: [
            { text: "Tamil Nadu", correct: false },
            { text: "Kerala", correct: true },
            { text: "Karnataka", correct: false },
            { text: "Odisha", correct: false },
        ]
    },
    {
        question: "What is the national flower of India?",
        answers: [
            { text: "Rose", correct: false },
            { text: "Sunflower", correct: false },
            { text: "Lotus", correct: true },
            { text: "Jasmine", correct: false },
        ]
    },
    {
        question: "Which Indian festival is known as the Festival of Lights?",
        answers: [
            { text: "Holi", correct: false },
            { text: "Navratri", correct: false },
            { text: "Diwali", correct: true },
            { text: "Eid", correct: false },
        ]
    }
];

//  quiz state 
let currentQuestionIndex = 0;
let score = 0;
let answerDisabled = false;

totalQuestionSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

//events listener 
startButton.addEventListener('click', startQuiz)
restartButton.addEventListener('click', restartQuiz)
// restartButton.addEventListener('click', restart - quiz)

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    scoreSpan.textContent = 0;

    startScreen.classList.remove('active');
    quizScreen.classList.add('active');

    showQuestion()
}

// questions 

function showQuestion() {
    // reset state
    answerDisabled = false;
    const currentQuestion = quizQuestions[currentQuestionIndex];
    currentQuestionSpan.textContent = currentQuestionIndex + 1;


    const progressPercent = (currentQuestionIndex / quizQuestions.length) * 100;
    progressBar.style.width = progressPercent + "%";

    questionText.textContent = currentQuestion.question;


    answersContainer.innerHTML = "";

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement('button')
        button.textContent = answer.text;
        button.classList.add("answer-btn");
        // dataset is a propert to store custome data
        button.dataset.correct = answer.correct;

        button.addEventListener('click', selectAnswer)

        answersContainer.appendChild(button)

    })
}


function selectAnswer(e) {
    if (answerDisabled) return

    answerDisabled = true;
    const selectedButton = e.target;
    const isCorrect = selectedButton.dataset.correct === "true"

    Array.from(answersContainer.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add('correct')

        } else if (button === selectedButton) {
            button.classList.add('incorrect')
        }
    });

    if (isCorrect) {
        score++;
        scoreSpan.textContent = score

    }
    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < quizQuestions.length) {
            showQuestion()

        } else {
            showResult()
        }
    }, 1000)

}

function showResult() {
    quizScreen.classList.remove('active');
    resultScreen.classList.add('active');

    finalScoreSpan.textContent = score;

    const percentage = (score / quizQuestions.length) * 100;
    if (percentage === 100) {
        resultMessage.textContent = "Wow! You are a Genius"
    } else if (percentage >= 80) {
        resultMessage.textContent = " Impresive! You have a Great Knowledge !"
    }
    else if (percentage >= 60) {
        resultMessage.textContent = " good! keep it up"
    }
    else if (percentage >= 40) {
        resultMessage.textContent = "Good effort! keep learning"
    }
    else if (percentage <= 20) {
        resultMessage.textContent = "Try hard my Nigga .."
    }
    else {
        resultMessage.textContent = "You failed my nigga  !"
    }
}


function restartQuiz() {
    resultScreen.classList.remove('active');
    startQuiz();
}




