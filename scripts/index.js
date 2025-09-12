const words = ["example", "javascript", "coding", "challenge"];
let currentWord = "";
let tries = 0;
let mistakes = 0;
let wrongLetters = [];
function generateRandomWord() {
  // Generate and display scrambled word
  const wordDisplay = document.querySelector(".scrambled-word-display");
  let randomIndex = Math.floor(Math.random() * words.length);
  currentWord = words[randomIndex].toLowerCase();
  wordDisplay.value = scrambleWord(currentWord);
  handleInput();
}
function scrambleWord(word) {
  // Scramble and return the scrambled word
  let splitWord = word.split("");
  for (let i = splitWord.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1)); // random index from 0 to i
    [splitWord[i], splitWord[j]] = [splitWord[j], splitWord[i]]; // switch element
  }
  createInputFields(splitWord.length);
  let scrambledString = splitWord.join("");
  return scrambledString;
}
function createInputFields(wordLength) {
  // Create number of input fields according to the number of letters
  const inputBox = document.querySelector(".input-box");
  inputBox.replaceChildren(); // Clear  all input fields
  // Create input element
  function createInputElement() {
    const attributes = {
      class: "input-box__item",
      type: "text",
      maxlength: "1",
      value: "",
      readonly: "",
      tabindex: "-1",
    };
    const newElement = document.createElement("input");
    for (let key in attributes) {
      newElement.setAttribute(key, attributes[key]);
    }
    inputBox.appendChild(newElement);
  }
  for (let i = 0; i < wordLength; i++) {
    createInputElement();
  }
}
function handleInput() {
  // Handle input change event
  const inputItems = document.querySelectorAll(".input-box__item");
  if (inputItems.length === 0) return;
  inputItems[0].setAttribute("tabindex", "0");
  inputItems[0].removeAttribute("readonly");
  inputItems[0].focus();
  inputItems.forEach((input, index) => {
    input.addEventListener("input", () => {
      const nextInput = inputItems[index + 1];
      if (nextInput && input.value.trim() !== "") {
        input.setAttribute("readonly", "");
        input.setAttribute("tabindex", "-1");
        nextInput.setAttribute("tabindex", "0");
        nextInput.removeAttribute("readonly");
        nextInput.focus();
      }
      checkUserGuess(inputItems);
    });
    input.addEventListener("mousedown", (e) => {
      if (input.getAttribute("tabindex") === "-1") {
        e.preventDefault();
      }
    });
  });
}
function checkUserGuess(inputItems) {
  const userGuess = Array.from(inputItems)
    .map((i) => i.value)
    .join("")
    .toLowerCase();
  const allFilled = Array.from(inputItems).every((i) => i.value.trim() !== "");
  if (userGuess.length === currentWord.length && allFilled) {
    if (userGuess === currentWord) {
      setTimeout(() => {
        alert("🎉 Победа! Слово введено правильно.");
        resetProgress();
        generateRandomWord();
      }, 200);
    } else {
      //CheckForErrorAndItsRecordInAnArray
      for (let i = 0; i < currentWord.length; i++) {
        const letter = userGuess[i];
        if (letter !== currentWord[i]) {
          wrongLetters.push(letter);
        }
      }
      tries++;
      updateMistakesDisplay();
      updateTriesDisplay();
      setTimeout(() => {
        alert("❌ Неправильно. Попробуй ещё раз!");
        if (tries >= 5) {
          alert("🔄 Превышено количество попыток. Генерируем новое слово.");
          resetProgress();
          generateRandomWord();
        } else {
          resetGame();
        }
      }, 200);
    }
  }
}
function resetGame() {
  const inputItems = document.querySelectorAll(".input-box__item");
  inputItems.forEach((input, index) => {
    input.value = "";
    input.setAttribute("readonly", "");
    input.setAttribute("tabindex", "-1");
  });
  inputItems[0].removeAttribute("readonly");
  inputItems[0].setAttribute("tabindex", "0");
  inputItems[0].focus();
}
//
const wordMistakesDisplay = document.querySelector(".progress-box__word-mistakes");
const triesCounterDisplay = document.querySelector(".progress-box__tries-counter");
const progressBarItems = document.querySelectorAll(".progress-bar__item");
function updateMistakesDisplay() {
  wordMistakesDisplay.textContent = wrongLetters.join(", ");
}
function updateTriesDisplay() {
  triesCounterDisplay.textContent = `(${tries}/5)`;
  progressBarItems.forEach((dot, index) => {
    dot.classList.toggle("progress-bar__item--active", index < tries);
  });
}
function resetProgress() {
  tries = 0;
  wrongLetters = [];
  wordMistakesDisplay.textContent = "";
  triesCounterDisplay.textContent = `(0/5)`;
  progressBarItems.forEach((dot) => dot.classList.remove("progress-bar__item--active"));
}
//
const randomBtn = document.querySelector(".random-btn");
const resetBtn = document.querySelector(".reset-btn");
randomBtn.addEventListener("click", generateRandomWord);
resetBtn.addEventListener("click", resetGame);

// Initial load
generateRandomWord();
