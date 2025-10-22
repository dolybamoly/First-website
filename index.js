let timer; 

function showAnswer() {
  const input = document.getElementById("answerInput").value;

  if (input.trim() !== "") { 
    document.getElementById("answers").innerHTML += "<p>" + input + "</p>";
    document.getElementById("answerInput").value = "";
  }
}

const quotes = [
  "Practice makes perfect.",
  "JavaScript is fun to learn.",
  "Typing fast is a useful skill.",
  "Coding is like solving puzzles."
];

const quoteElement = document.getElementById("quote");
const typedText = document.getElementById("typedText");
const startBtn = document.getElementById("startBtn");
const result = document.getElementById("result");

let startTime, currentQuote;

startBtn.addEventListener("click", () => {
  currentQuote = quotes[Math.floor(Math.random() * quotes.length)];
  quoteElement.textContent = currentQuote;

  typedText.disabled = false;
  typedText.value = "";
  typedText.focus();

  result.textContent = "";
  clearTimeout(timer); 

  startTime = new Date().getTime();

  
  timer = setTimeout(() => {
    typedText.disabled = true;
    const typed = typedText.value;
    result.textContent = `🕔 Time's up! You typed: "${typed}"`;
  }, 20000); 
});

typedText.addEventListener("input", () => {
  if (typedText.value === currentQuote) {
    clearTimeout(timer); 
    const endTime = new Date().getTime();
    const timeTaken = (endTime - startTime) / 1000;
    result.textContent = `✅ You finished in ${timeTaken.toFixed(2)} seconds!`;
    typedText.disabled = true;
  }
});
