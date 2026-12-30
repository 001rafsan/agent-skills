---
name: bot-difficulty-levels
description: "Create computer opponents that feel beatable at the easy level and clever at the hard one, without cheating. Use when adding bots to a card, board, sports or strategy game, or when players say the computer is too stupid or unfair."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: games
---

# Bot difficulty levels

Players do not want the best opponent. They want a close game against someone who seems to think.

## One brain, three settings

Build one reasonable player and weaken it on purpose. Three separate bots triple the bugs.

1. **Candidates:** all legal moves from the rules engine, using the view of that seat only.
2. **Score** each with 4 to 8 plain features, such as "gets rid of a high card" or "leaves my king open", times a weight.
3. **Choose** with a temperature:

| Level | Sees | Chooses | Slips |
| --- | --- | --- | --- |
| Easy | own cards | often second or third best | misses an obvious chance now and then |
| Normal | also what was played | mostly the best | rarely |
| Hard | also what others probably hold, two moves ahead | the best | never by chance |

An easy bot must make **human** mistakes, like overlooking a threat. A bot that throws away its best card at random looks broken.

## Stronger play

- Perfect information, small board: alpha-beta search with a time limit, deepening step by step.
- Hidden cards or dice: deal the unknown cards at random 50 to 200 times to match what is known, play each out quickly, and take the move with the best average.
- Limit the thinking time to 50 ms per frame or use a worker, so that the table does not freeze.

## Feeling alive

- Think for 600 to 1,500 ms, longer for hard decisions, short when only one move exists.
- Give each a habit: one is bold, one collects. Small differences in the weights are enough.
- Never comment with triumph. A nod after your good move is worth more.

## Do not cheat

If the hard level needs to look at your cards, players notice, and every loss feels stolen. If you do help a struggling player, do it with easier starting hands in single-player mode, never in a match with others.

## Tune with numbers

Let levels play 2,000 games against each other: Hard should beat Normal in 60 to 70%, Normal should beat Easy in 65 to 75%. Against real beginners Easy should lose about two of three. Change one weight at a time.

## Check

No illegal moves in 10,000 games, no loops, and the longest thinking time on a cheap phone.
