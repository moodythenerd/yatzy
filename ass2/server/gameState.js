// ---------------------------------------------------------
// SERVER-SIDE GAME STATE FOR YATZY ASSIGNMENT 2
// ---------------------------------------------------------

// Stores one Yatzy game at a time
export const gameState = {
    dice: [1, 1, 1, 1, 1],
    held: [false, false, false, false, false],
    rollsLeft: 3,
    categories: {
        Ones: 0, Twos: 0, Threes: 0, Fours: 0, Fives: 0, Sixes: 0,
        "Three of a Kind": 0, "Four of a Kind": 0, "Full House": 0,
        "Small Straight": 0, "Large Straight": 0, Chance: 0, Yatzy: 0
    },
    total: 0
};

// ---------------------------------------------------------
// UTILITY: Roll Dice (only unheld dice)
// ---------------------------------------------------------
export function rollDice() {
    if (gameState.rollsLeft <= 0) return;

    for (let i = 0; i < 5; i++) {
        if (!gameState.held[i]) {
            gameState.dice[i] = Math.floor(Math.random() * 6) + 1;
        }
    }

    gameState.rollsLeft--;
    return gameState;
}

// ---------------------------------------------------------
// UTILITY: Toggle Hold a Die
// ---------------------------------------------------------
export function toggleHold(index) {
    gameState.held[index] = !gameState.held[index];
    return gameState;
}

// ---------------------------------------------------------
// RESET GAME
// ---------------------------------------------------------
export function resetGame() {
    gameState.dice = [1, 1, 1, 1, 1];
    gameState.held = [false, false, false, false, false];
    gameState.rollsLeft = 3;

    for (let cat in gameState.categories) {
        gameState.categories[cat] = 0;
    }

    gameState.total = 0;

    return gameState;
}
// ---------------------------------------------------------
// SCORING LOGIC (Migrated from YatzyEngine.js)
// ---------------------------------------------------------

function calculateScore(category, vals) {
    const counts = [1,2,3,4,5,6].map(n => vals.filter(v => v === n).length);
    const sum = vals.reduce((a,b) => a + b, 0);

    switch(category) {
        case "Ones": return counts[0] * 1;
        case "Twos": return counts[1] * 2;
        case "Threes": return counts[2] * 3;
        case "Fours": return counts[3] * 4;
        case "Fives": return counts[4] * 5;
        case "Sixes": return counts[5] * 6;

        case "Three of a Kind":
            return counts.some(c => c >= 3) ? sum : 0;

        case "Four of a Kind":
            return counts.some(c => c >= 4) ? sum : 0;

        case "Full House":
            return counts.includes(3) && counts.includes(2) ? 25 : 0;

        case "Small Straight":
            return hasStraight(counts, 4) ? 30 : 0;

        case "Large Straight":
            return hasStraight(counts, 5) ? 40 : 0;

        case "Chance":
            return sum;

        case "Yatzy":
            return counts.includes(5) ? 50 : 0;

        default:
            return 0;
    }
}

function hasStraight(counts, len) {
    const seq = counts.map(c => c > 0 ? 1 : 0).join("");
    return (seq.includes("1111") && len === 4) ||
        (seq.includes("11111") && len === 5);
}

// ---------------------------------------------------------
// SCORE CATEGORY (Server-side version of game.score())
// ---------------------------------------------------------
export function scoreCategory(category) {
    const vals = gameState.dice;
    const pts = calculateScore(category, vals);

    gameState.categories[category] = pts;

    gameState.total = Object.values(gameState.categories)
        .reduce((a,b) => a + b, 0);

    gameState.rollsLeft = 3;
    gameState.held = [false, false, false, false, false];

    return gameState;
}
