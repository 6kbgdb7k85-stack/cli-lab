import chalk from "chalk";
import { select } from "@inquirer/prompts";

export async function showMainMenue(gameState) {
  const action = await select({
    message: "Main Menu",
    choices: [
      { name: "Start Game", value: "start" },
      { name: "See Stats", value: "stats" },
      { name: "Reset Stats", value: "reset" },
      { name: "Exit", value: "exit" },
    ],
  });

  switch (action) {
    case "start":
      await startGame(gameState);
      break;
    case "stats":
      showStats(gameState);
      await select({
        message: 'Select "Back" to return to menu.',
        choices: [{ name: "Back", value: "back" }],
      });
      await showMainMenue(gameState);
      break;
    case "reset":
      resetStats(gameState);
      console.log(chalk.blue("Stats reset"));
      await showMainMenue(gameState);
      break;
    case "exit":
      console.log("Goodbye");
      process.exit(0);
      break;
  }
}

export async function startGame(gameState) {
  const choices = ["rock", "paper", "scissors"];
  const computerChoice = choices[Math.floor(Math.random() * choices.length)];
  const userChoice = await select({
    message: "Choose your weapon.",
    choices: choices.map((choice) => ({
      name: choice,
      value: choice,
    })),
  });

  const result = determineWinner(computerChoice, userChoice);
  updateStats(result, gameState);

  console.log(chalk.blue(`Computer chose ${computerChoice}`));

  switch (result) {
    case "win":
      console.log(chalk.green("You Win!"));
      break;
    case "lose":
      console.log(chalk.red("You Lose!"));
      break;
    default:
      console.log(chalk.yellow("It's a draw."));
  }
  showMainMenue(gameState)
}

export function determineWinner(computerChoice, userChoice) {
  const winMap = {
    rock: "scissors",
    papaer: "rock",
    scissors: "paper",
  };
  if (userChoice === computerChoice) {
    return "tie";
  }
  return winMap[userChoice] === computerChoice ? "win" : "lose";
}

export function updateStats(result, gameState) {
  gameState.stats[result] += 1;
}

export function showStats(gameState) {
  console.log(chalk.blue("Game Statistics:"));
  console.log(chalk.green(`Wins: ${gameState.stats.win}`));
  console.log(chalk.red(`Losses: ${gameState.stats.lose}`));
  console.log(chalk.yellow(`Ties: ${gameState.stats.tie}`));
}

export function resetStats(gameState) {
  gameState.stats = {
    win: 0,
    lose: 0,
    tie: 0,
  };
}
