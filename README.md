
# Rock Paper Scissors — Battle Arena

An interactive Rock Paper Scissors game featuring adaptive computer opponents, local multiplayer, configurable match formats, real-time scoring, and persistent performance analytics. Built using HTML5, CSS3, and vanilla JavaScript, the application combines classic gameplay with statistical decision-making and a responsive gaming interface.

## Live Demo

[Play Rock Paper Scissors — Battle Arena](https://saloni-1919.github.io/Rock-Paper-Scissors-Game/)

## Overview

Rock Paper Scissors — Battle Arena transforms the classic hand gesture game into an interactive gaming experience with configurable opponents, multiple match formats, and performance tracking.

Players can compete against a computer using random or adaptive strategies, challenge another player locally, and monitor their performance through persistent statistics and match history.

## Key Features

- Player vs Computer mode
- Local Player vs Player mode
- Random computer strategy
- Adaptive computer strategy
- Statistical pattern recognition
- Best of 3, 5 and 7 match formats
- Real-time scoreboard
- Automatic round and match result detection
- Draw handling
- Animated hand gesture reveals
- Winner and loser highlighting
- Match completion state management
- Invalid move prevention
- Persistent match statistics
- Win-rate calculations
- Current and best winning streaks
- Recent match history with timestamps
- Independent statistics for each match configuration
- Keyboard shortcuts
- Match restart and replay functionality
- Responsive desktop, tablet and mobile layouts
- Reduced-motion accessibility support

## Game Modes

### Player vs Computer

Players compete against a computer-controlled opponent using one of two available strategies.

| Strategy | Description                                                            |
| -------- | ---------------------------------------------------------------------- |
| Random   | Selects rock, paper or scissors randomly                               |
| Adaptive | Analyzes previous player selections and predicts frequently used moves |

### Player vs Player

Two players compete locally using the same device. Player selections remain hidden on the game display until both players have submitted their moves.

## Match Formats

| Format    | Required Victories |
| --------- | ------------------ |
| Best of 3 | 2 wins             |
| Best of 5 | 3 wins             |
| Best of 7 | 4 wins             |

Drawn rounds do not contribute toward the required number of victories.

## Adaptive Computer Strategy

The adaptive opponent uses frequency-based statistical analysis to identify patterns in previous player selections.

The strategy evaluates up to twelve previous moves and predicts the player's most frequently selected gesture.

### Decision Process

1. Record completed player selections.
2. Analyze recent move frequencies.
3. Identify the most frequently selected gesture.
4. Determine its corresponding counter-move.
5. Introduce randomized selections to maintain unpredictability.
6. Submit the computer's move independently of the player's current selection.

The computer uses random selection when insufficient historical data is available. It also maintains a 25% probability of selecting a random move during adaptive gameplay.

### Counter-Move Strategy

| Predicted Player Move | Computer Counter-Move |
| --------------------- | --------------------- |
| Rock                  | Paper                 |
| Paper                 | Scissors              |
| Scissors              | Rock                  |

This approach demonstrates statistical pattern recognition, probability-based decision-making, and adaptive game logic.

## Performance Analytics

The application maintains independent statistics for each combination of game mode, computer strategy and match format.

### Recorded Metrics

- Total match victories
- Total match defeats
- Drawn rounds
- Match win rate
- Current winning streak
- Best winning streak
- Recent match results
- Match timestamps

### Win Rate Calculation

Win Rate (%) = Match Wins / Total Completed Matches × 100

The ten most recent completed matches are retained for each configuration using persistent browser storage.

## Keyboard Controls

| Key | Action          |
| --- | --------------- |
| 1   | Select Rock     |
| 2   | Select Paper    |
| 3   | Select Scissors |

Players can interact with the application using either mouse, touch or keyboard controls.

## Technology Stack

| Technology           | Purpose                                 |
| -------------------- | --------------------------------------- |
| HTML5                | Semantic application structure          |
| CSS3                 | Interface styling and animations        |
| JavaScript (ES6+)    | Game logic and state management         |
| Statistical Analysis | Adaptive opponent strategy              |
| Probability          | Randomized decision-making              |
| DOM API              | Dynamic interface rendering             |
| Local Storage API    | Persistent statistics and match history |
| CSS Grid             | Game arena and dashboard layouts        |
| Flexbox              | Responsive component alignment          |
| GitHub Pages         | Static application hosting              |

## Application Architecture

```text
Player Interaction
        |
        v
Game State Management
        |
        v
Game Mode Selection
        |
        +-----------------------+
        |                       |
        v                       v
Local Multiplayer       Computer Opponent
                                |
                         Strategy Selection
                                |
                      +---------+---------+
                      |                   |
                      v                   v
                   Random              Adaptive
                                         |
                                  Frequency Analysis
        |                                |
        +--------------------------------+
                         |
                         v
                  Round Evaluation
                         |
                         v
                  Score Management
                         |
                         v
                  Match Evaluation
                         |
                         v
              Statistics & Match History
                         |
                         v
                    Local Storage
```

## Engineering Highlights

- Rule-based game outcome evaluation.
- Frequency-based adaptive opponent implementation.
- Historical move analysis using a rolling observation window.
- Probability-based strategy selection.
- Independent computer move generation.
- Structured game-state management.
- Configurable match termination conditions.
- Prevention of invalid and duplicate round submissions.
- Separation of game logic and visual rendering.
- Real-time scoreboard synchronization.
- Dynamic performance metric calculations.
- Persistent statistics across browser sessions.
- Independent statistics for each match configuration.
- Event-driven JavaScript architecture.
- Keyboard event handling.
- Responsive interface design using CSS Grid and Flexbox.
- Accessible controls and reduced-motion support.
- Dependency-free client-side architecture.

## Project Structure

```text
Rock-Paper-Scissors-Game/
├── assets/
│   ├── Game artwork
│   ├── Hand gesture images
│   └── Interface assets
├── index.html
├── styles.css
├── game.html
├── game.css
├── game.js
└── README.md
```

## Data Persistence

The application uses the Local Storage API to preserve match statistics, winning streaks and recent match history across browser sessions.

All statistics are stored locally without requiring external databases, user accounts or backend services.

## Deployment

Rock Paper Scissors is a lightweight, client-side web application designed for GitHub Pages hosting.

- **Hosting Platform:** GitHub Pages
- **Application Type:** Interactive Browser Game
- **Entry Point:** index.html
- **Live Application:** [Rock Paper Scissors — Battle Arena](https://saloni-1919.github.io/Rock-Paper-Scissors-Game/)

**Topics:** `software-engineering`, `javascript`, `html5`, `css3`, `game-development`, `browser-game`, `rock-paper-scissors`, `game-ai`, `adaptive-algorithms`, `pattern-recognition`, `statistical-analysis`, `probability`, `local-storage`, `state-management`, `responsive-design`

## Acknowledgments

Inspired by the classic Rock Paper Scissors game, statistical decision-making, and interactive game design. Original reference materials remain the property of their respective owners.

## Author

**Saloni Nathani**

- [GitHub](https://github.com/saloni-1919)
- [LinkedIn](https://www.linkedin.com/in/saloninathani)
- [Portfolio](https://saloni-1919.github.io/saloni-portfolio/)
