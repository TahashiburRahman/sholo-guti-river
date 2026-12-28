import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import vm from "node:vm";

const source = await readFile(new URL("../js/rules.js", import.meta.url), "utf8");
const context = vm.createContext({});
vm.runInContext(`${source}\nglobalThis.rules = { P, E, J, moves, apply };`, context);
const { P, E, J, moves, apply } = context.rules;

test("board graph has 37 points and valid, symmetric edges", () => {
  assert.equal(P.length, 37);
  assert.equal(E.length, P.length);
  for (let from = 0; from < E.length; from++) {
    for (const to of E[from]) {
      assert.ok(to >= 0 && to < P.length);
      assert.ok(E[to].has(from));
    }
  }
});

test("starting position has 16 pieces per player and legal moves", () => {
  const board = P.map(([, y]) => y < 2 ? 1 : y > 2 ? 2 : 0);
  const movesForOne = moves(board, 1);
  assert.equal(board.filter((piece) => piece === 1).length, 16);
  assert.equal(board.filter((piece) => piece === 2).length, 16);
  assert.ok(movesForOne.length > 0);
  assert.ok(movesForOne.every((move) => move.path.length >= 2));
});

test("capture moves remove the jumped piece without mutating the input board", () => {
  const from = J.findIndex((jumps) => jumps.length > 0);
  const [middle, to] = J[from][0];
  const board = Array(P.length).fill(0);
  board[from] = 1;
  board[middle] = 2;
  const original = board.slice();

  const move = moves(board, 1).find((candidate) =>
    candidate.path.length === 2 && candidate.path[1] === to && candidate.cap[0] === middle
  );
  assert.ok(move);
  assert.deepEqual(board, original);

  const result = apply(board, move, 1);
  assert.equal(result[from], 0);
  assert.equal(result[middle], 0);
  assert.equal(result[to], 1);
  assert.deepEqual(board, original);
});
