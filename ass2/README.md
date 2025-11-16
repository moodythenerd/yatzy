# Yatzy Game – Assignment 2

This project is the enhanced, server-powered version of my Yatzy game.  
All game logic from Assignment 1 has been migrated from the browser to a backend server built with Node.js and Express.  
The client now acts purely as the visual interface, while the server manages and returns the entire game state.

## Features
- Complete Yatzy gameplay handled fully on the server
- Backend-controlled dice rolling, holding, scoring, and turn handling
- Server-side category scoring for all Yatzy rules
- Frontend updates the visuals based on server responses
- Smooth gameplay identical to Assignment 1, now powered by API calls

## How to Play
- The game begins with five dice showing the value **1**
- Click **Roll** to roll all unheld dice (you get **3 rolls per turn**)
- Click any die to **hold** it (held dice stay fixed on the next roll)
- After rolling, click a scoring category in the scoreboard to **score the current dice**
- Each category can only be scored once
- After scoring, the turn resets with 3 rolls again
- Click **New Game** to reset everything and start over

## Frontend Design
- Clean and modern UI using HTML and CSS
- Dice displayed using Unicode dice icons (⚀ ⚁ ⚂ ⚃ ⚄ ⚅)
- Held dice are visually highlighted
- Scoreboard includes all categories and a total score section
- Buttons designed for simplicity and readability
- Layout divided into a Dice Panel and Scoreboard Panel
- Consistent color palette and smooth visual feedback

## Technologies Used
- **Node.js** – backend runtime
- **Express.js** – API server
- **CORS** – enables communication between client and server
- **JavaScript (ES Modules)** – used in server code
- **HTML** – UI structure
- **CSS** – styling and layout
- **Fetch API** – client communicates with server through JSON responses

## Backend Details
- Stores all game state: dice, held flags, rolls left, category scores, total
- Handles all logic for scoring and game rules
- Includes logic for:
    - Upper section scoring (Ones–Sixes)
    - Three/Four of a Kind
    - Full House
    - Small and Large Straight
    - Chance
    - Yatzy (50 points)
- Returns the full game state after each action

## Client Behavior
- Uses Fetch API to contact the server for:
    - Rolling dice
    - Toggling holds
    - Scoring categories
    - Starting a new game
- Renders everything using the server’s returned state (dice, holds, scoreboard, total)
- Does not perform any game logic locally

## Summary
This version of the Yatzy game demonstrates a full client–server architecture.  
The backend controls all logic, while the frontend displays the game and interacts through API calls.  

