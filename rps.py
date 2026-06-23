import random
options = ["rock", "paper", "scissors"]
print("Welcome to Rock, Paper, Scissors!")
player_choice = input("Enter your choice (rock, paper, scissors): ").lower()
computer_choice = random.choice(options)
print(f"Computer chose: {computer_choice}")
if player_choice == computer_choice:
    print("It's a tie!")
elif player_choice == "rock":
    if computer_choice == "scissors":
        print("You win! Rock beats scissors.")
    else:
        print("You lose! Scissors beats rock.")
elif player_choice == "paper":
    if computer_choice == "rock":
        print("You win! Paper beats rock.")
    else:
        print("You lose! Rock beats paper.")
elif player_choice == "scissors":
    if computer_choice == "paper":
        print("You win! Scissors beats paper.")
    else:
        print("You lose! Paper beats scissors.")