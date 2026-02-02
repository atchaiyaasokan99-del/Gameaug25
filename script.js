const startScreen = document.getElementById("startScreen");
const quiz = document.getElementById("quiz");
const result = document.getElementById("result");

const questionEl = document.getElementById("question");
const options = document.getElementsByClassName("option");

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const finalMsg = document.getElementById("finalMsg");

const questions = [
  {
    q: "When did we actually say we liked each other?",
    options: ["August 12", "August 3", "August 9"],
    correct: 0
  },
  {
    q: "When did you started texting me?",
    options: ["July 3", "July 9", "July 5"],
    correct: 1
  },
    {
    q: "what do you think i liked about you?",
    options: ["Love", "Everything", "Lust"],
    correct: 1
  }
];

let currentQuestion = 0;

// START BUTTON
document.getElementById("startButton").onclick = () => {
  startScreen.classList.add("hidden");
  quiz.classList.remove("hidden");
  loadQuestion();
};

// LOAD QUESTION
function loadQuestion() {
  questionEl.innerText = questions[currentQuestion].q;
  for (let i = 0; i < options.length; i++) {
    options[i].innerText = questions[currentQuestion].options[i];
  }
}

// CHECK ANSWER
function checkAnswer(index) {
  if (index === questions[currentQuestion].correct) {
    currentQuestion++;
    if (currentQuestion < questions.length) {
      loadQuestion();
    } else {
      showFinalPage();
    }
  }
}

// ⭐ FINAL PAGE LOGIC (IMPORTANT)
function showFinalPage() {
  quiz.classList.add("hidden");
  result.classList.remove("hidden");

  const yesBtn = document.getElementById("yesBtn");
  const noBtn = document.getElementById("noBtn");
  const finalMsg = document.getElementById("finalMsg");

  yesBtn.onclick = () => {
    finalMsg.innerText = "Yayyy! I love you too ❤️🥹";
  };

  noBtn.onmouseenter = () => {
    const x = Math.random() * 180;
    const y = Math.random() * 120;
    noBtn.style.position = "absolute";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
  };
}