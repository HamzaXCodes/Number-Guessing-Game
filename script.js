const gameNumber = parseInt(Math.random() * 100 + 1);

let guessField = document.querySelector("#guessField");
let submitBtn = document.querySelector("#subt");
let prevGuesses = document.querySelector(".guesses");
let remainGuesses = document.querySelector(".lastResult");
let gameMessage = document.querySelector(".lowOrHi");

// Guess storing Variables:

let previousGuesses = [];
let maxGuesses = 10;
let numGuesses = 0;
let playgame = true;

if (playgame) {
  submitBtn.addEventListener("click", function (e) {
    e.preventDefault();
    let guess = parseInt(guessField.value);
    validateNum(guess); // passing to validateNum function
  });
}

// Validation:

function validateNum(guess) {
  if (isNaN(guess)) {
    alert("Please enter a Valid Number");
  } else if (guess < 0) {
    alert("Enter a number more than 0");
  } else if (guess > 100) {
    alert("Enter a number less than 100");
  } else {
    checkNum(guess);
  }
}

// Checking Number:

function checkNum(guess) {
  numGuesses++;
  if (numGuesses === maxGuesses) {
    displaMessage(`❌ Game Over! The correct number was "${gameNumber}"`);
    endGame();
  } else if (guess === gameNumber) {
    displaMessage(
      `🎉 Congrates You Guessed the Correct Number "${gameNumber}"`
    );
    endGame();
  } else if (guess < gameNumber) {
    displaMessage("The Number is too Low");
  } else if (guess > gameNumber) {
    displaMessage("The Number is too High");
  } else if (guess > gameNumber) {
    displaMessage("The Number is too High");
  } else if (numGuesses === 10) {
    displaMessage("Game End");
  }
  displaGuesses(guess);
}

// Display guess:

function displaGuesses(guess) {
  remainGuesses.innerHTML = maxGuesses - numGuesses;
  previousGuesses.push(guess);
  prevGuesses.innerHTML = previousGuesses.join(", ");
}

// Display message:

function displaMessage(message) {
  gameMessage.textContent = message;
  console.log(gameNumber);

  guessField.value = "";
}

//

function endGame() {
  guessField.disabled = true;
  submitBtn.disabled = true;
}
