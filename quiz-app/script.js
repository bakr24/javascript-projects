

const quizData = [
    {
        question: "What is the capital of France?",
        answers: [
            "Berlin",
            "Madrid",
            "Paris",
            "Rome"
        ],
        correct: "Paris"
    },

    {
        question: "What is 2 + 2?",
        answers: [
            "3",
            "4",
            "5",
            "6"
        ],
        correct: "4"
    },

    {
        question: "What is the largest planet in our solar system?",
        answers: [
            "Earth",
            "Jupiter",
            "Mars",
            "Saturn"
        ],
        correct: "Jupiter"
    },

    {
        question: "What is the chemical symbol for water?",
        answers: [
            "H2O",
            "O2",
            "CO2",
            "NaCl"
        ],
        correct: "H2O"
    },

    {
        question: "What is the currency of Japan?",
        answers: [
            "Yen",
            "Dollar",
            "Euro",
            "Pound"
        ],
        correct: "Yen"
    }
];


const question = document.getElementById("question");
const questionNumber = document.getElementById("question-number");
const answerButtons = document.querySelectorAll(".answer-btn");
const nextButton = document.getElementById("next-btn");
const score = document.getElementById("score");



let currentQuestion = 0;
let userScore = 0;



function loadQuestion() {

    questionNumber.textContent =
        `Question ${currentQuestion + 1} of ${quizData.length}`;

    question.textContent =
        quizData[currentQuestion].question;

    answerButtons.forEach((button, index) => {

        button.textContent =
            quizData[currentQuestion].answers[index];

    });

}



answerButtons.forEach((button) => {

    button.addEventListener("click", () => {

        if (button.textContent === quizData[currentQuestion].correct) {

            userScore++;

        }

        currentQuestion++;

        if (currentQuestion < quizData.length) {

            loadQuestion();

        } else {

            showScore();

        }

    });

});



function showScore() {

    questionNumber.textContent = "Quiz Completed!";

    question.textContent =
        `Your Score: ${userScore} / ${quizData.length}`;

    answerButtons.forEach((button) => {

        button.style.display = "none";

    });

    nextButton.style.display = "none";

    score.textContent = "Thank you for playing!";

}



loadQuestion();