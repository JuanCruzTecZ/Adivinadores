import test from "node:test";
import assert from "node:assert/strict";
import { addPlayer, beginGame, createRoom, finishTurnByTimeout, getTurnRemainingMs, selectWordAndStart } from "./game.js";

test("mime turns rotate to a different player and publish the next mime", () => {
  const room = createRoom("1234", "host");
  for (let i = 0; i < 3; i++) addPlayer(room, `Jugador ${i + 1}`, `device-${i}`);
  assert.equal(beginGame(room).ok, true);
  const first = room.game.turn.activeMimeId;
  const option = room.game.turn.wordOptions[0];
  assert.equal(selectWordAndStart(room, option), true);
  assert.equal(finishTurnByTimeout(room), false);
  room.game.turn.startedAt = Date.now() - 60001;
  assert.equal(finishTurnByTimeout(room), true);
  assert.notEqual(room.game.turn.activeMimeId, first);
  assert.equal(room.game.lastTurn.mimeName, room.players[first].name);
  assert.equal(room.game.turn.status, "selecting");
  assert.equal(getTurnRemainingMs(room.game.turn), 60000);
});
