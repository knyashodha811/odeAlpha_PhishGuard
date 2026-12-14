// PHISHGUARD - Phishing Awareness Quiz

const questions = [
    {
        question: "What is phishing?",
        options: [
            "A type of online game",
            "A cyberattack to steal personal information",
            "A computer hardware problem",
            "A programming language"
        ],
        answer: 1
    },
    {
        question: "Which is a warning sign of a phishing email?",
        options: [
            "Unknown sender",
            "Urgent messages asking for passwords",
            "Suspicious links",
            "All of the above"
        ],
        answer: 3
    },
    {
        question: "What should you do with a suspicious link?",
        options: [
            "Click immediately",
            "Share with friends",
            "Avoid clicking and verify the sender",
            "Enter your password"
        ],
        answer: 2
    },
    {
        question: "What is social engineering?",
        options: [
            "Building websites",
            "Manipulating people to reveal confidential information",
            "Creating software",
            "Installing antivirus"
        ],
        answer: 1
    },
    {
        question: "How can you protect your online accounts?",
        options: [
            "Use strong passwords",
            "Enable two-factor authentication",
            "Never share OTPs",
            "All of the above"
        ],
        answer: 3
    }
];

let currentQuestion = 0;
let score = 0;

function loadQuestion() {
    const q = questions[currentQuestion];

    document.getElementById("question").textContent =
        q.question;

    const optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";

    q.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.textContent = option;
        button.onclick = () => checkAnswer(index);

        optionsDiv.appendChild(button);
    });

    document.getElementById("feedback").textContent = "";
}

function checkAnswer(selected) {
    const correct = questions[currentQuestion].answer;

    const buttons = document.querySelectorAll("#options button");
    buttons.forEach(button => button.disabled = true);

    if (selected === correct) {
        score++;
        document.getElementById("feedback").textContent =
            "Correct! Great job.";
    } else {
        document.getElementById("feedback").textContent =
            "Incorrect! Correct answer: " +
            questions[currentQuestion].options[correct];
    }
}

function nextQuestion() {
    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    document.getElementById("quiz").innerHTML =
        `<h2>Quiz Completed!</h2>
         <h3>Your Score: ${score} / ${questions.length}</h3>
         <p>${score >= 3 ? "Excellent work! Stay cyber safe." :
         "Keep learning and stay alert!"}</p>
         <button onclick="restartQuiz()">Try Again</button>`;
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;

    document.getElementById("quiz").innerHTML = `
        <h2>Phishing Awareness Quiz</h2>
        <div id="question"></div>
        <div id="options"></div>
        <p id="feedback"></p>
        <button onclick="nextQuestion()">Next Question</button>
    `;

    loadQuestion();
}

loadQuestion();