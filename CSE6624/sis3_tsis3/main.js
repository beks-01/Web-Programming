let secret = Math.floor(Math.random() * 10) + 1;
let tries = 0;

function checkGuess() {
    const input = document.getElementById("guessInput");
    const msg = document.getElementById("message");
    const guess = Number(input.value);

    tries++;
    document.getElementById("attempts").innerText = "Attempts: " + tries; 

    if (guess === secret) {
        msg.innerText = "🎉 Correct! Perfect espresso dose!"; 
        msg.style.color = "green"; 
        input.disabled = true; 
    } else if (guess < secret) {
        msg.innerText = "Too light! Add more beans (Higher).";
        msg.style.color = "orange";
    } else {
        msg.innerText = "Too heavy! Remove some beans (Lower).";
        msg.style.color = "red";
    }
    input.value = "";
}

function resetGame() {
    secret = Math.floor(Math.random() * 10) + 1;
    tries = 0;
    const input = document.getElementById("guessInput");
    input.disabled = false;
    input.value = "";
    document.getElementById("message").innerText = "New game! Guess 1-10:";
    document.getElementById("message").style.color = "black";
    document.getElementById("attempts").innerText = "Attempts: 0";
}