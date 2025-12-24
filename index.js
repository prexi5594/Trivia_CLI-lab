const readline = require("readline");
const questions = require("./questions.json");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let score = 0;
let currentQuestion = 0;

// Ask each question
function askQuestion() {
  if (currentQuestion < questions.length) {
    const q = questions[currentQuestion];
    console.log(`\nQ${currentQuestion + 1}: ${q.question}`);
    q.options.map((opt, index) => console.log(`${index + 1}. ${opt}`));

    rl.question("Your answer (type number): ", (answer) => {
      const userChoice = q.options[parseInt(answer) - 1];
      if (userChoice === q.answer) {
        console.log("✅ Correct!");
        score++;
      } else {
        console.log(`❌ Wrong! The correct answer was ${q.answer}`);
      }
      currentQuestion++;
      askQuestion();
    });
  } else {
    console.log(`\n🎉 Quiz Over! Your Score: ${score} / ${questions.length}`);
    rl.close();
  }
}

// Start the quiz
function startQuiz() {
  console.log("🎲 Welcome to Trivia CLI Quiz!");
  console.log("⏱ You have 60 seconds to complete the quiz.\n");

  // Timer to end quiz after 60 seconds
  const timer = setTimeout(() => {
    console.log(`\n⏰ Time's up! Your Score: ${score} / ${questions.length}`);
    rl.close();
  }, 60000);

  rl.on("close", () => clearTimeout(timer));

  askQuestion();
}

startQuiz();
