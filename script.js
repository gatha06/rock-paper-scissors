function playGame(playerChoice) {
    
    const options = ["rock", "paper", "scissors"];
    const randomIndex = Math.floor(Math.random() * 3);
    const computerChoice = options[randomIndex];
    
    let result = "";

    if (playerChoice === computerChoice) {
        result = "It's a tie! 🤝";
    } 
    else if (playerChoice === "rock") {
        if (computerChoice === "scissors") {
            result = "You win!Rock smashes scissors.";
        } else {
            result = "You lose! Paper covers rock.";
        }
    }
    else if (playerChoice === "paper") {
        if (computerChoice === "rock") {
            result = "You win! Paper beats rock.";
        } else {
            result = "You lose! Scissors beats paper.";
        }
    } 
    else if (playerChoice === "scissors") {
        if (computerChoice === "paper") {
            result = "You win! Scissors beats paper.";
        } else {
            result = "You lose! Rock smashes scissors.";
        }
    }
    document.getElementById("game-result").innerHTML = `
        You chose: <strong>${playerChoice}</strong> <br>
        Computer chose: <strong>${computerChoice}</strong> <br><br>
        <strong>${result}</strong>
    `;
}