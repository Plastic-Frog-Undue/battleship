import Ship from "./ship.js";

test("ship starts with 0 hits", () => {
  const ship = new Ship(3);
  expect(ship.hits).toBe(0);
});

test("hit increases hits", () => {
  const ship = new Ship(3);
  ship.hit();
  expect(ship.hits).toBe(1);
});

test("ship sinks correctly", () => {
  const ship = new Ship(2);
  ship.hit();
  ship.hit();
  expect(ship.isSunk()).toBe(true);
});
