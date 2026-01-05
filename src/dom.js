export function renderBoard(board, container, clickable = false, handler) {
  container.innerHTML = "";

  for (let y = 0; y < 10; y++) {
    for (let x = 0; x < 10; x++) {
      const cell = document.createElement("div");
      const coord = `${x},${y}`;
      cell.classList.add("cell");

      if (board.missedAttacks.includes(coord)) {
        cell.classList.add("miss");
      }

      board.ships.forEach(obj => {
        if (obj.coordinates.includes(coord) && obj.ship.hits > 0) {
          cell.classList.add("hit");
        }
      });

      if (clickable) {
        cell.addEventListener("click", () => handler(coord));
      }

      container.appendChild(cell);
    }
  }
}

  