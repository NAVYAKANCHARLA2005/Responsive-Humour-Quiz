const quizData = [
  {
    question: "Why did the scarecrow win an award?",
    options: ["Because he was scary", "Because he stood out in his field", "Because he was corny", "Because he had strawng arms"],
    answer: 1,
    explanation: "He was outstanding in his field. Literally."
  },
  {
    question: "What's orange and sounds like a parrot?",
    options: ["A carrot", "An orange bird", "A screaming pumpkin", "A tangerine"],
    answer: 0,
    explanation: "A carrot. Get it? Sounds like 'parrot'!"
  },
  {
    question: "Why don't scientists trust atoms?",
    options: ["They lie", "They break easily", "They make up everything", "They vanish"],
    answer: 2,
    explanation: "Because atoms make up everything — including lies!"
  },
  {
    question: "Why did the tomato turn red?",
    options: ["Because it saw the salad dressing", "It was shy", "It was hot", "It was ripe"],
    answer: 0,
    explanation: "Blushing tomatoes? It saw the salad dressing!"
  },
  {
    question: "How do you organize a space party?",
    options: ["With planets", "You planet", "With NASA", "You moon it"],
    answer: 1,
    explanation: "You 'planet' — plan it. Genius pun!"
  },
  {
    question: "Why don’t skeletons fight each other?",
    options: ["They have no guts", "They're bonely", "Too fragile", "They love each other"],
    answer: 0,
    explanation: "No guts, no glory!"
  },
  {
    question: "What's brown and sticky?",
    options: ["Chocolate", "A branch", "A stick", "A muddy glove"],
    answer: 2,
    explanation: "A stick. Not what you were thinking, huh?"
  },
  {
    question: "Why did the bicycle fall over?",
    options: ["It was tired", "It had a flat tire", "It was two-tired", "It crashed"],
    answer: 2,
    explanation: "It was 'two-tired' — pun intended."
  },
  {
    question: "How does a penguin build its house?",
    options: ["With ice", "Igloos", "It glues it together", "Contractors"],
    answer: 2,
    explanation: "It glues (igloos) it together. 🐧"
  },
  {
    question: "Why don’t eggs tell jokes?",
    options: ["They're too shy", "They crack each other up", "No yolk", "Shell shocked"],
    answer: 1,
    explanation: "Because they’d crack each other up!"
  }
];

const form = document.getElementById('quiz-form');

quizData.forEach((q, i) => {
  const qDiv = document.createElement('div');
  qDiv.className = 'question';

  const qTitle = document.createElement('h3');
  qTitle.innerText = `Q${i + 1}: ${q.question}`;
  qDiv.appendChild(qTitle);

  const optionsDiv = document.createElement('div');
  optionsDiv.className = 'options';

  q.options.forEach((opt, idx) => {
    const label = document.createElement('label');
    const input = document.createElement('input');
    input.type = 'radio';
    input.name = `question${i}`;
    input.value = idx;
    label.appendChild(input);
    label.append(` ${opt}`);
    optionsDiv.appendChild(label);
  });

  qDiv.appendChild(optionsDiv);
  form.appendChild(qDiv);
});

function submitQuiz() {
  const resultsDiv = document.getElementById('results');
  resultsDiv.innerHTML = '';
  let score = 0;

  quizData.forEach((q, i) => {
    const userAnswer = document.querySelector(`input[name="question${i}"]:checked`);
    const userChoice = userAnswer ? parseInt(userAnswer.value) : null;

    const result = document.createElement('div');
    result.innerHTML = `<strong>Q${i + 1}: ${q.question}</strong><br/>`;

    if (userChoice === q.answer) {
      score++;
      result.innerHTML += `<span style="color:green;">✔ Correct: ${q.options[q.answer]}</span>`;
    } else {
      result.innerHTML += `<span style="color:red;">✖ Your Answer: ${userChoice !== null ? q.options[userChoice] : 'No answer'}<br/>
      ✅ Correct Answer: ${q.options[q.answer]}</span>`;
    }

    const explanation = document.createElement('div');
    explanation.className = 'explanation';
    explanation.innerText = `💡 Why? ${q.explanation}`;

    resultsDiv.appendChild(result);
    resultsDiv.appendChild(explanation);
    resultsDiv.appendChild(document.createElement('hr'));
  });

  const finalScore = document.createElement('h2');
  finalScore.innerText = `🎉 You scored ${score} out of ${quizData.length}!`;
  resultsDiv.prepend(finalScore);
}
