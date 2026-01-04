const quotes = [
    "Believe in yourself.",
    "Hard work beats talent.",
    "Never give up.",
    "Success starts with you.",
    "Dream it. Do it.",
    "Small steps every day.",
    "Stay positive, work hard.",
    "Your only limit is your mind.",
    "Make today amazing."
];

function newQuote() {
    const index = Math.floor(Math.random() * quotes.length);
    document.getElementById("quote").innerText = quotes[index];
}
