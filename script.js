// 🇮🇳 General Knowledge Quiz - India
const quizData = [
  {
    question: "What is the national animal of India?",
    options: ["Lion", "Tiger", "Elephant", "Leopard"],
    answer: "Tiger"
  },
  {
    question: "Which city is known as the 'Pink City' of India?",
    options: ["Jaipur", "Udaipur", "Delhi", "Jodhpur"],
    answer: "Jaipur"
  },
  {
    question: "Who was the first Prime Minister of India?",
    options: ["Mahatma Gandhi", "Jawaharlal Nehru", "Sardar Patel", "Rajendra Prasad"],
    answer: "Jawaharlal Nehru"
  },
  {
    question: "Which river is known as the 'Ganga of the South'?",
    options: ["Krishna", "Cauvery", "Godavari", "Yamuna"],
    answer: "Godavari"
  },
  {
    question: "What is the national sport of India?",
    options: ["Cricket", "Hockey", "Kabaddi", "Football"],
    answer: "Hockey"
  },
  {
    question: "In which year did India gain independence?",
    options: ["1945", "1947", "1950", "1962"],
    answer: "1947"
  },
  {
    question: "Which is the largest state in India by area?",
    options: ["Maharashtra", "Rajasthan", "Madhya Pradesh", "Uttar Pradesh"],
    answer: "Rajasthan"
  },
  {
    question: "Who is known as the 'Missile Man of India'?",
    options: ["Homi J. Bhabha", "Vikram Sarabhai", "A.P.J. Abdul Kalam", "C.V. Raman"],
    answer: "A.P.J. Abdul Kalam"
  }
];

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const resultEl = document.getElementById("result");

let currentQuestion = 0;
let score = 0;
let answered = false;

// Load a question
function loadQuestion() {
  const currentQuiz = quizData[currentQuestion];
  questionEl.textContent = currentQuiz.question;
  optionsEl.innerHTML = "";
  answered = false;

  // Always hide Next button until an option is chosen
  nextBtn.classList.add("hidden");

  currentQuiz.options.forEach(option => {
    const button = document.createElement("button");
    button.textContent = option;
    button.onclick = () => selectAnswer(button, option);
    optionsEl.appendChild(button);
  });
}

// Handle option selection
function selectAnswer(button, selected) {
  if (answered) return; // prevent multiple clicks
  answered = true;

  const correctAnswer = quizData[currentQuestion].answer;
  const allButtons = optionsEl.querySelectorAll("button");

  allButtons.forEach(btn => {
    if (btn.textContent === correctAnswer) {
      btn.classList.add("correct");
    }
    if (btn === button && selected !== correctAnswer) {
      btn.classList.add("wrong");
    }
    btn.disabled = true; // disable all buttons after selection
  });

  if (selected === correctAnswer) {
    score++;
  }

  nextBtn.classList.remove("hidden");
}

// Next button click
nextBtn.addEventListener("click", () => {
  currentQuestion++;
  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    showResult();
  }
});

// Show result
function showResult() {
  document.getElementById("quiz").classList.add("hidden");
  resultEl.classList.remove("hidden");
  resultEl.textContent = `🎉 You scored ${score} out of ${quizData.length}! 🇮🇳`;
}

// Start quiz
loadQuestion();
