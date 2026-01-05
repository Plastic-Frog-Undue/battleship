import Game from "./game.js";
import { renderBoard } from "./dom.js";

const game = new Game();

const playerBoard = document.getElementById("player-board");
const enemyBoard = document.getElementById("enemy-board");
const status = document.getElementById("status");

function update() {
  renderBoard(game.player.gameboard, playerBoard);
  renderBoard(
    game.computer.gameboard,
    enemyBoard,
    true,
    handleAttack
  );
}

function handleAttack(coord) {
  const result = game.playTurn(coord);
  update();
  if (result) status.textContent = result;
}

update();
