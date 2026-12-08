
const $ = id => document.getElementById(id);

const MOVES = ['rock', 'paper', 'scissors'];

const BEATS = {
    rock: 'scissors',
    paper: 'rock',
    scissors: 'paper'
};

const COUNTER = {
    rock: 'paper',
    paper: 'scissors',
    scissors: 'rock'
};

const buttons = [...document.querySelectorAll('.choice')];

const emptyStats = () => ({
    wins: 0,
    losses: 0,
    draws: 0,
    streak: 0,
    bestStreak: 0,
    history: []
});

function loadStats() {
    try {
        const data = JSON.parse(
            localStorage.getItem('rps.statistics.v1')
        );

        return data && typeof data === 'object'
            ? data
            : {};
    } catch {
        return {};
    }
}

let statistics = loadStats();

let playerScore = 0;
let opponentScore = 0;
let round = 1;
let firstChoice = null;
let roundFinished = false;
let matchFinished = false;
let previousMoves = [];

function statsKey() {
    const mode = $('mode').value;

    return mode === 'computer'
        ? `computer-${$('strategy').value}-${$('format').value}`
        : `multiplayer-${$('format').value}`;
}

function getStats() {
    const key = statsKey();

    if (!statistics[key]) {
        statistics[key] = emptyStats();
    }

    return statistics[key];
}

function saveStats() {
    try {
        localStorage.setItem(
            'rps.statistics.v1',
            JSON.stringify(statistics)
        );
    } catch {
        // Continue using session statistics.
    }
}

function targetWins() {
    return Math.floor(Number($('format').value) / 2) + 1;
}

function opponentName() {
    return $('mode').value === 'computer'
        ? 'Computer'
        : 'Player 2';
}

function randomMove() {
    return MOVES[Math.floor(Math.random() * MOVES.length)];
}

function computerMove() {
    const adaptive = $('strategy').value === 'adaptive';

    if (
        !adaptive ||
        previousMoves.length < 2 ||
        Math.random() < 0.25
    ) {
        return randomMove();
    }

    const frequency = {
        rock: 0,
        paper: 0,
        scissors: 0
    };

    previousMoves.slice(-12).forEach(move => {
        frequency[move]++;
    });

    const highest = Math.max(...Object.values(frequency));

    const predictions = MOVES.filter(
        move => frequency[move] === highest
    );

    const predicted = predictions[
        Math.floor(Math.random() * predictions.length)
    ];

    return COUNTER[predicted];
}

function evaluateRound(player, opponent) {
    if (player === opponent) return 'draw';

    return BEATS[player] === opponent
        ? 'win'
        : 'loss';
}

function capitalize(value) {
    return value.charAt(0).toUpperCase() + value.slice(1);
}

function setMessage(message, type = '') {
    $('result').textContent = message;
    $('result').className = type;
}

function renderHand(id, move = null, state = '') {
    const container = $(id);

    container.className = `hand ${state}`;
    container.replaceChildren();

    if (!move) {
        const placeholder = document.createElement('span');

        placeholder.textContent = '?';
        container.appendChild(placeholder);
        return;
    }

    const image = document.createElement('img');

    image.src = `assets/${move}-logo.png`;
    image.alt = capitalize(move);

    container.appendChild(image);
}

function renderScore() {
    $('player-score').textContent = playerScore;
    $('opponent-score').textContent = opponentScore;

    $('round-counter').textContent = `Round ${round}`;

    $('match-label').textContent =
        `FIRST TO ${targetWins()} WINS`;
}

function renderStats() {
    const stats = getStats();
    const total = stats.wins + stats.losses;

    $('wins').textContent = stats.wins;
    $('losses').textContent = stats.losses;
    $('draws').textContent = stats.draws;
    $('streak').textContent = stats.streak;
    $('best-streak').textContent = stats.bestStreak;

    $('win-rate').textContent = total
        ? `${Math.round(stats.wins / total * 100)}%`
        : '0%';

    $('stats-mode').textContent =
        $('mode').value === 'computer'
            ? `Computer · ${capitalize($('strategy').value)} · Best of ${$('format').value}`
            : `Multiplayer · Best of ${$('format').value}`;

    const history = $('history');

    history.replaceChildren();

    if (!stats.history.length) {
        const empty = document.createElement('p');

        empty.className = 'empty-history';
        empty.textContent = 'No completed matches yet.';

        history.appendChild(empty);
        return;
    }

    for (const match of stats.history) {
        const item = document.createElement('div');

        item.className =
            `history-item ${match.won ? 'win' : 'loss'}`;

        const title = document.createElement('strong');

        title.textContent =
            `${match.won ? 'Player 1 wins' : `${opponentName()} wins`} · ${match.player}–${match.opponent}`;

        const date = document.createElement('small');

        date.textContent =
            new Date(match.date).toLocaleString();

        item.append(title, date);
        history.appendChild(item);
    }
}

function setControls(enabled) {
    buttons.forEach(button => {
        button.disabled = !enabled;
    });
}

function finishMatch() {
    if (matchFinished) return;

    matchFinished = true;

    const stats = getStats();
    const won = playerScore >= targetWins();

    if (won) {
        stats.wins++;
        stats.streak++;

        stats.bestStreak = Math.max(
            stats.bestStreak,
            stats.streak
        );
    } else {
        stats.losses++;
        stats.streak = 0;
    }

    stats.history.unshift({
        won,
        player: playerScore,
        opponent: opponentScore,
        date: Date.now()
    });

    stats.history = stats.history.slice(0, 10);

    saveStats();
    renderStats();

    setMessage(
        won
            ? 'Player 1 wins the match!'
            : `${opponentName()} wins the match!`,
        won ? 'win' : 'loss'
    );

    $('next-round').textContent = 'Play Again';
    $('next-round').hidden = false;
}

function resolveRound(player, opponent) {
    if (roundFinished || matchFinished) return;

    roundFinished = true;

    const outcome = evaluateRound(player, opponent);

    renderHand(
        'player-hand',
        player,
        outcome === 'win'
            ? 'winner'
            : outcome === 'loss' ? 'loser' : ''
    );

    renderHand(
        'opponent-hand',
        opponent,
        outcome === 'loss'
            ? 'winner'
            : outcome === 'win' ? 'loser' : ''
    );

    if (outcome === 'draw') {
        getStats().draws++;

        setMessage('Draw! Both selected the same move.', 'draw');
    } else if (outcome === 'win') {
        playerScore++;

        setMessage(
            `${capitalize(player)} beats ${opponent}. Player 1 wins!`,
            'win'
        );
    } else {
        opponentScore++;

        setMessage(
            `${capitalize(opponent)} beats ${player}. ${opponentName()} wins!`,
            'loss'
        );
    }

    setControls(false);
    renderScore();

    saveStats();
    renderStats();

    if (
        playerScore >= targetWins() ||
        opponentScore >= targetWins()
    ) {
        finishMatch();
        return;
    }

    $('next-round').textContent = 'Next Round';
    $('next-round').hidden = false;
}

function selectMove(move) {
    if (
        !MOVES.includes(move) ||
        roundFinished ||
        matchFinished
    ) {
        return;
    }

    if ($('mode').value === 'computer') {
        const opponent = computerMove();

        previousMoves.push(move);

        resolveRound(move, opponent);
        return;
    }

    if (firstChoice === null) {
        firstChoice = move;

        setMessage('Move locked. Pass the device to Player 2.');

        renderHand('player-hand');
        return;
    }

    resolveRound(firstChoice, move);
}

function resetRound() {
    firstChoice = null;
    roundFinished = false;

    renderHand('player-hand');
    renderHand('opponent-hand');

    $('next-round').hidden = true;

    setMessage(
        $('mode').value === 'computer'
            ? 'Choose your move'
            : 'Player 1 — Choose your move'
    );

    setControls(true);
    renderScore();
}

function resetMatch() {
    playerScore = 0;
    opponentScore = 0;
    round = 1;
    matchFinished = false;
    previousMoves = [];

    $('strategy-container').hidden =
        $('mode').value !== 'computer';

    $('opponent-label').textContent = opponentName();
    $('fighter-opponent').textContent = opponentName();

    resetRound();
    renderStats();
}

buttons.forEach(button => {
    button.addEventListener('click', () => {
        selectMove(button.dataset.choice);
    });
});

$('next-round').addEventListener('click', () => {
    if (matchFinished) {
        resetMatch();
    } else {
        round++;
        resetRound();
    }
});

['mode', 'strategy', 'format'].forEach(id => {
    $(id).addEventListener('change', resetMatch);
});

$('restart').addEventListener('click', resetMatch);

$('clear-stats').addEventListener('click', () => {
    if (!confirm('Clear statistics for this match configuration?')) {
        return;
    }

    statistics[statsKey()] = emptyStats();

    saveStats();
    resetMatch();
});

document.addEventListener('keydown', event => {
    if (
        event.repeat ||
        event.ctrlKey ||
        event.altKey ||
        event.metaKey ||
        ['INPUT', 'SELECT', 'TEXTAREA'].includes(event.target.tagName)
    ) {
        return;
    }

    const index = ['1', '2', '3'].indexOf(event.key);

    if (index !== -1) {
        event.preventDefault();
        selectMove(MOVES[index]);
    }
});

resetMatch();
