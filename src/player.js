import Gameboard from "./gameboard.js";

class Player {
  constructor(type = "real") {
    this.type = type;
    this.gameboard = new Gameboard();
    this.attacks = new Set();
  }

  attack(enemyBoard, coordinate) {
    if (this.attacks.has(coordinate)) return false;

    this.attacks.add(coordinate);
    enemyBoard.receiveAttack(coordinate);
    return true;
  }

  randomAttack(enemyBoard) {
    let coord;
    do {
      const x = Math.floor(Math.random() * 10);
      const y = Math.floor(Math.random() * 10);
      coord = `${x},${y}`;
    } while (this.attacks.has(coord));

    this.attack(enemyBoard, coord);
  }
}

export default Player;
