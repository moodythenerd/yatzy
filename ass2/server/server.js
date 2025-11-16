import express from 'express';
import cors from 'cors';

import {
    gameState,
    rollDice,
    toggleHold,
    resetGame,
    scoreCategory
} from './gameState.js';

const app = express();
app.use(express.json());
app.use(cors());

// NEW GAME
app.post('/game/new', (req, res) => {
    resetGame();
    res.json(gameState);
});

// GET STATE
app.get('/game/state', (req, res) => {
    res.json(gameState);
});

// ROLL
app.post('/game/roll', (req, res) => {
    rollDice();
    res.json(gameState);
});

// HOLD
app.post('/game/hold', (req, res) => {
    const index = req.body.index;
    toggleHold(index);
    res.json(gameState);
});

// SCORE
app.post('/game/score', (req, res) => {
    const { category } = req.body;
    scoreCategory(category);
    res.json(gameState);
});

// RESET
app.delete('/game/reset', (req, res) => {
    resetGame();
    res.json(gameState);
});

// START SERVER
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`🔥 Yatzy API running at http://localhost:${PORT}`);
});
