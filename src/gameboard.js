import Ship from "./ship.js";

class Gameboard {
  constructor() {
    this.ships = [];
    this.missedAttacks = [];
  }

  placeShip(length, coordinates) {
    const ship = new Ship(length);
    this.ships.push({ ship, coordinates });
  }

  receiveAttack(coordinate) {
    for (const obj of this.ships) {
      if (obj.coordinates.includes(coordinate)) {
        obj.ship.hit();
        return;
      }
    }
    this.missedAttacks.push(coordinate);
  }

  allShipsSunk() {
    return this.ships.every(obj => obj.ship.isSunk());
  }
}

export default Gameboard;
