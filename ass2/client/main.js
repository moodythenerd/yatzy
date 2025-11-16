// ---------------------------------------------------------
// CLIENT-SIDE MAIN.JS FOR ASSIGNMENT 2 (FETCH VERSION)
// ---------------------------------------------------------

console.log("main.js loaded");

// Select UI elements
const diceContainer = document.getElementById("dice-container");
const rollInfo = document.getElementById("roll-info");
const btnRoll = document.getElementById("btn-roll");
const btnEnd = document.getElementById("btn-end");
const btnNew = document.getElementById("btn-new");
const scoreBody = document.getElementById("score-body");
const totalCell = document.getElementById("total");

// Dice symbols
const DICE_SYMBOLS = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];

// ---------------------------------------------------------
// API HELPERS (FULL URL TO PORT 3000)
// ---------------------------------------------------------

async function getState() {
    const res = await fetch("http://localhost:3000/game/state");
    return res.json();
}

async function rollDiceAPI() {
    const res = await fetch("http://localhost:3000/game/roll", {
        method: "POST"
    });
    return res.json();
}

async function toggleHoldAPI(index) {
    const res = await fetch("http://localhost:3000/game/hold", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ index })
    });
    return res.json();
}

async function scoreCategoryAPI(category) {
    const res = await fetch("http://localhost:3000/game/score", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ category })
    });
    return res.json();
}

async function newGameAPI() {
    const res = await fetch("http://localhost:3000/game/new", {
        method: "POST"
    });
    return res.json();
}

// ---------------------------------------------------------
// RENDER FUNCTIONS
// ---------------------------------------------------------

function renderDice(state) {
    diceContainer.innerHTML = "";

    state.dice.forEach((value, index) => {
        const d = document.createElement("div");
        d.className = "die";
        if (state.held[index]) d.classList.add("held");

        d.textContent = DICE_SYMBOLS[value - 1];

        // Toggle hold on click
        d.addEventListener("click", async () => {
            const updatedState = await toggleHoldAPI(index);
            updateUI(updatedState);
        });

        diceContainer.appendChild(d);
    });
}

function renderRollsLeft(state) {
    rollInfo.textContent = `Rolls left: ${state.rollsLeft}`;
}

function renderScoreboard(state) {
    scoreBody.innerHTML = "";

    for (const cat in state.categories) {
        const row = document.createElement("tr");

        const catCell = document.createElement("td");
        catCell.textContent = cat;

        const valCell = document.createElement("td");
        valCell.textContent = state.categories[cat];

        row.append(catCell, valCell);

        // scoring click
        row.addEventListener("click", async () => {
            if (state.categories[cat] === 0) {
                const updatedState = await scoreCategoryAPI(cat);
                updateUI(updatedState);
            }
        });

        scoreBody.appendChild(row);
    }

    totalCell.textContent = state.total;
}

// ---------------------------------------------------------
// MASTER UI REFRESHER
// ---------------------------------------------------------

function updateUI(state) {
    renderDice(state);
    renderRollsLeft(state);
    renderScoreboard(state);
}

// ---------------------------------------------------------
// BUTTON EVENTS
// ---------------------------------------------------------

btnRoll.addEventListener("click", async () => {
    const updatedState = await rollDiceAPI();
    updateUI(updatedState);
});

btnEnd.addEventListener("click", async () => {
    const updatedState = await newGameAPI();
    updateUI(updatedState);
});

btnNew.addEventListener("click", async () => {
    const updatedState = await newGameAPI();
    updateUI(updatedState);
});

// ---------------------------------------------------------
// INITIAL LOAD
// ---------------------------------------------------------

window.addEventListener("DOMContentLoaded", async () => {
    const state = await getState();
    updateUI(state);
});
