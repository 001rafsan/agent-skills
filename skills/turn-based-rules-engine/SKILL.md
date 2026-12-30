---
name: turn-based-rules-engine
description: "Build the rules of a board or card game as a small pure module that can be tested, replayed, played by bots and shared between browser and server. Use when starting a card, board or dice game, or when game logic is tangled with animation."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: games
---

# Turn-based rules engine

Write the game so that it could be played in a terminal. Graphics come later and only ever watch.

## Shape

```js
export const setup = (players, seed) => state;
export const moves = (state) => [/* every legal move for the player whose turn it is */];
export const play  = (state, move) => ({ state: next, events: [] });
export const result = (state) => null | { winner, scores };
```

- **State** is plain data that survives `JSON.parse(JSON.stringify(state))`. No classes, functions or DOM.
- **`play` never changes its input.** It returns a new state, or throws on an illegal move.
- **Chance is part of the state:** keep a seed and advance it. The same seed and moves always give the same game.
- **Events** tell the screen what happened, in order: `{ type: "deal", to: 2, card: "R7" }`. Animation plays events; it does not compare states.

## Steps

1. Write the rules as a numbered list, including the arguments families have: what if the draw pile is empty? Can you finish on a special card? Decide and note it.
2. Code `setup` and `moves`. Print them for ten random positions and check by hand.
3. Code `play`, one kind of move at a time, with a test for each rule number.
4. Let random players finish 10,000 games. Check after every move: number of cards is constant, scores add up, there is always a legal move or a result, and no game exceeds a sensible length. This finds more bugs than all handwritten tests.
5. When one fails, save the seed and the moves. That is the test case.

## Hidden information

`view(state, player)` returns what one player may know, with others' cards replaced by a count. In online games only this leaves the server. A bot gets the same view, or it cheats without meaning to.

## Undo, replay, spectators

All follow from the list of moves: replay is `moves.reduce(play)`, undo is the same without the last one, joining late is the state plus events from now on.

## Check

Node runs a whole game without a browser in milliseconds. Changing the graphics does not touch this file.
