const mysteries = [
    {
        title: "Murder at the Opera",
        story: "The lead soprano was found dead backstage during the final act.",
        clues: ["The poison was in her water bottle.", "Only cast had access backstage.", "A jealous understudy was nearby."],
        suspects: ["Sophia", "Carlos", "Maria"],
        solution: "Maria"
    },
    {
        title: "The Poisoned Tea Party",
        story: "A guest collapsed after sipping tea during a high-society garden party.",
        clues: ["The teacup had traces of cyanide.", "The maid served the tea.", "One guest refused to drink."],
        suspects: ["Madame Gray", "The Maid", "Mr. Thorn"],
        solution: "Mr. Thorn"
    },
    {
        title: "Death in the Library",
        story: "The librarian was found crushed under a fallen shelf.",
        clues: ["The shelf was tampered with.", "There was a secret feud.", "Security cameras were disabled."],
        suspects: ["Librarian's Assistant", "Professor Oak", "Miss Reed"],
        solution: "Librarian's Assistant"
    },
    {
        title: "Vanishing in Venice",
        story: "A famous artist vanished the night before his gallery opening.",
        clues: ["A forged painting was found.", "The manager was acting nervous.", "Boat logs were missing."],
        suspects: ["Gallery Manager", "Rival Artist", "Bodyguard"],
        solution: "Gallery Manager"
    },
    {
        title: "The Final Curtain",
        story: "The lead actor was found dead after the curtain call.",
        clues: ["Prop gun had real bullets.", "Someone switched the props.", "The understudy was missing."],
        suspects: ["Director", "Understudy", "Stagehand"],
        solution: "Understudy"
    }
];

let currentMystery = 0;
let teamStartTime = null;
let teamNumber = null;

function startGame() {
    teamNumber = document.getElementById("team-number").value;
    document.getElementById("team-select").style.display = "none";
    document.getElementById("mystery-area").style.display = "block";
    teamStartTime = new Date();
    loadMystery();
}

function loadMystery() {
    const mystery = mysteries[currentMystery];
    document.getElementById("mystery-title").textContent = mystery.title;
    document.getElementById("mystery-story").textContent = mystery.story;
    document.getElementById("mystery-clues").innerHTML = "<strong>Clues:</strong><ul>" + mystery.clues.map(clue => "<li>" + clue + "</li>").join('') + "</ul>";
    document.getElementById("mystery-suspects").innerHTML = "<strong>Suspects:</strong> " + mystery.suspects.join(', ');
    document.getElementById("suspect-input").value = "";
    document.getElementById("result").textContent = "";
    updateTimer();
}

function submitSuspect() {
    const guess = document.getElementById("suspect-input").value.trim();
    if (guess.toLowerCase() === mysteries[currentMystery].solution.toLowerCase()) {
        currentMystery++;
        if (currentMystery < mysteries.length) {
            alert("Correct! Moving to next mystery.");
            loadMystery();
        } else {
            const totalTime = Math.floor((new Date() - teamStartTime) / 1000);
            document.getElementById("mystery-area").innerHTML = `<h2>Congratulations, Team ${teamNumber}!</h2><p>You solved all mysteries in ${totalTime} seconds.</p>`;
        }
    } else {
        document.getElementById("result").textContent = "Incorrect suspect. Try again.";
    }
}

function updateTimer() {
    if (teamStartTime) {
        const elapsed = Math.floor((new Date() - teamStartTime) / 1000);
        document.getElementById("timer").textContent = "Elapsed Time: " + elapsed + " seconds";
        setTimeout(updateTimer, 1000);
    }
}