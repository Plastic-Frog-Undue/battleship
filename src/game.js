import Player from "./player.js";

class Game {
  constructor() {
    this.player = new Player("real");
    this.computer = new Player("computer");
    this.gameOver = false;

    // Temporary ship placement
    this.player.gameboard.placeShip(3, ["0,0", "0,1", "0,2"]);
    this.computer.gameboard.placeShip(3, ["5,5", "5,6", "5,7"]);
  }

  playTurn(coordinate) {
    if (this.gameOver) return;

    const valid = this.player.attack(
      this.computer.gameboard,
      coordinate
    );

    if (!valid) return;

    if (this.computer.gameboard.allShipsSunk()) {
      this.gameOver = true;
      return "Player wins!";
    }

    this.computer.randomAttack(this.player.gameboard);

    if (this.player.gameboard.allShipsSunk()) {
      this.gameOver = true;
      return "Computer wins!";
    }
  }
}

export default Game;
