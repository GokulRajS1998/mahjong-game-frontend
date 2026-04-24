// gameService.js

const MAX_TILE_VALUE = 10;
const MIN_TILE_VALUE = 0;

let drawPile = [];
let discardPile = [];
let reshuffleCount = 0;

// ---------- Helpers ----------

function shuffle(array) {
  return [...array].sort(() => Math.random() - 0.5);
}

function createDeck() {
  const deck = [];

  // Number tiles (1–9, 4 copies each)
  for (let i = 1; i <= 9; i++) {
    for (let j = 0; j < 4; j++) {
      deck.push({
        id: crypto.randomUUID(),
        type: "number",
        value: i,
      });
    }
  }

  // Dragons (4)
  for (let i = 0; i < 4; i++) {
    deck.push({
      id: crypto.randomUUID(),
      type: "dragon",
      value: 5,
    });
  }

  // Winds (4)
  for (let i = 0; i < 4; i++) {
    deck.push({
      id: crypto.randomUUID(),
      type: "wind",
      value: 5,
    });
  }

  return shuffle(deck);
}

export function initGame() {
  drawPile = createDeck();
  discardPile = [];
  reshuffleCount = 0;
}

function reshuffleDeck() {
  reshuffleCount++;

  if (reshuffleCount >= 3) {
    return { gameOver: true };
  }

  drawPile = shuffle([...discardPile, ...createDeck()]);
  discardPile = [];

  return { gameOver: false };
}

function drawTile() {
  if (drawPile.length === 0) {
    const reshuffle = reshuffleDeck();
    if (reshuffle.gameOver) return null;
  }
  return drawPile.pop();
}

export function generateHand() {
  return [drawTile(), drawTile()].filter(Boolean);
}

export function getTotal(hand) {
  return hand.reduce((sum, t) => sum + t.value, 0);
}

function updateTiles(hand, isWin) {
  let changes = [];

  const updatedHand = hand.map((tile) => {
    if (tile.type === "dragon" || tile.type === "wind") {
      const old = tile.value;

      let newVal = old + (isWin ? 1 : -1);
      newVal = Math.max(MIN_TILE_VALUE, Math.min(MAX_TILE_VALUE, newVal));

      if (old !== newVal) {
        changes.push({
          id: tile.id,
          type: tile.type,
          from: old,
          to: newVal,
        });
      }

      return { ...tile, value: newVal };
    }
    return tile;
  });

  return { updatedHand, changes };
}

function checkTileGameOver(hand) {
  return hand.some(
    (t) => t.value === MIN_TILE_VALUE || t.value === MAX_TILE_VALUE
  );
}

// ---------- MAIN GAME LOGIC ----------

export function playRound(currentHand, guess) {
  const currentTotal = getTotal(currentHand);

  // move old hand to discard
  discardPile.push(...currentHand);

  let nextHand = generateHand();

  if (nextHand.length < 2) {
    return {
      gameOver: true,
      reason: "Reshuffle limit reached",
    };
  }

  const nextTotal = getTotal(nextHand);

  const isCorrect =
    guess === "higher"
      ? nextTotal > currentTotal
      : nextTotal < currentTotal;

  // update tiles AFTER result
  const { updatedHand, changes } = updateTiles(nextHand, isCorrect);

  const tileGameOver = checkTileGameOver(updatedHand);

  return {
    isCorrect,
    message: isCorrect ? "You Win ✅" : "You Lose ❌",
    scoreDelta: isCorrect ? 1 : -1,
    nextHand: updatedHand,
    changes,
    gameOver: tileGameOver,
    drawCount: drawPile.length,
    discardCount: discardPile.length,
    reshuffleCount,
  };
}