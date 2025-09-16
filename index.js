let maxNumber = 10;
    let secretNumber = Math.floor(Math.random() * maxNumber) + 1;
    let attempts = 0;

    function setLevel() {
      let level = document.getElementById("level").value;
      maxNumber = Number(level);
      document.getElementById("rangeText").innerHTML = 
        `Guess a number between <b>1 and ${maxNumber}</b>`;
      resetGame();
    }

    function checkGuess() {
      let userGuess = Number(document.getElementById("guessInput").value);
      attempts++;

      if (userGuess === secretNumber) {
        document.getElementById("message").innerHTML = 
          "🎉 Correct! The number was " + secretNumber;
      } else if (userGuess < secretNumber) {
        document.getElementById("message").innerHTML = "📉 Too low! Try again.";
      } else if (userGuess > secretNumber) {
        document.getElementById("message").innerHTML = "📈 Too high! Try again.";
      }

      document.getElementById("attempts").innerHTML = "Attempts: " + attempts;
    }

    function resetGame() {
      secretNumber = Math.floor(Math.random() * maxNumber) + 1;
      attempts = 0;
      document.getElementById("message").innerHTML = "";
      document.getElementById("attempts").innerHTML = "";
      document.getElementById("guessInput").value = "";
    }
    //////////////////////////
    function checkGuess() {
  let guess = parseInt(document.getElementById("guessInput").value);
  let message = document.getElementById("message");

  if (guess !== secretNumber) {
    message.textContent = "❌ Wrong guess!";
    message.classList.add("shake");

    // 0.3s ke baad shake class hata do warna bar bar chalti nahi
    setTimeout(() => {
      message.classList.remove("shake");
    }, 300);
  } else {
    message.textContent = "🎉 Correct! You win!";
  }
}