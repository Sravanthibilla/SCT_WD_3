const questions = [
  {
    type: "single",
    question: "What is the capital of France?",
    options: ["Berlin", "Madrid", "Paris", "Rome"],
    answer: 2
  },
  {
    type: "multi",
    question: "Which of the following are programming languages?",
    options: ["HTML", "CSS", "Python", "JavaScript"],
    answer: [2, 3] // multiple correct answers
  },
  {
    type: "fill",
    question: "Fill in the blank: The chemical symbol for water is ___",
    answer: "H2O"
  },
  {
    type: "single",
    question: "Which planet is known as the Red Planet?",
    options: ["Earth", "Mars", "Jupiter", "Saturn"],
    answer: 1
  }
];

let currentIndex = 0;
let score = 0;

function showQuestion() {
  const questionElement = document.getElementById("question");
  const optionsContainer = document.getElementById("options");
  const currentQuestion = questions[currentIndex];

  questionElement.textContent = currentQuestion.question;
  optionsContainer.innerHTML = "";

  if (currentQuestion.type === "single") {
    currentQuestion.options.forEach((option, i) => {
      optionsContainer.innerHTML += `
        <div class="option">
          <input type="radio" name="option" value="${i}">
          <label>${option}</label>
        </div>`;
    });
  }

  if (currentQuestion.type === "multi") {
    currentQuestion.options.forEach((option, i) => {
      optionsContainer.innerHTML += `
        <div class="option">
          <input type="checkbox" name="option" value="${i}">
          <label>${option}</label>
        </div>`;
    });
  }

  if (currentQuestion.type === "fill") {
    optionsContainer.innerHTML = `
      <input type="text" id="fill-answer" placeholder="Type your answer here">
    `;
  }
}

function submitAnswer() {
  const currentQuestion = questions[currentIndex];
  let isCorrect = false;

  if (currentQuestion.type === "single") {
    const selected = document.querySelector("input[name='option']:checked");
    if (selected && parseInt(selected.value) === currentQuestion.answer) {
      isCorrect = true;
    }
  }

  if (currentQuestion.type === "multi") {
    const selected = document.querySelectorAll("input[name='option']:checked");
    const selectedValues = Array.from(selected).map(el => parseInt(el.value)).sort();
    const correctValues = currentQuestion.answer.sort();
    isCorrect = JSON.stringify(selectedValues) === JSON.stringify(correctValues);
  }

  if (currentQuestion.type === "fill") {
    const input = document.getElementById("fill-answer").value.trim();
    if (input.toLowerCase() === currentQuestion.answer.toLowerCase()) {
      isCorrect = true;
    }
  }

  if (isCorrect) score++;

  currentIndex++;
  if (currentIndex < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  document.getElementById("quiz").classList.add("hidden");
  const result = document.getElementById("result");
  result.classList.remove("hidden");
  result.innerHTML = `<h2>Your Score: ${score} / ${questions.length}</h2>`;
}

// Initialize
showQuestion();
