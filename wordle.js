///set variables for answer and the guesses
//hardcoded
const ANSWER = "MOODY";
const GUESSES = ["MIGHT", "FLOOD", "STRAY", "", "", ""]; // 6 rows

// determines the status of each letter in a full word
// brought over from last assignment - handles double letters correctly using targetCount map
function getStatus(guess, answer) {
    const result = new Array(5).fill("absent");     // start all 5 as absent by default
    const targetArr = answer.split("");             // split answer into array for comparison
    const guessArr = guess.split("");               // split guess into array for comparison
    const targetCount = {};                         // map to track remaining unmatched letters (no double counting)

    // count how many of each letter are in the answer
    targetArr.forEach(c => targetCount[c] = (targetCount[c] || 0) + 1);

    // first pass: mark correct positions (right letter, right spot)
    guessArr.forEach((char, i) => {
        if (char === targetArr[i]) {
            result[i] = "correct";
            targetCount[char]--;    // reduce count so this letter cant be matched again
        }
    });

    // second pass: mark present (right letter, wrong spot)
    guessArr.forEach((char, i) => {
        if (result[i] !== "correct") {          // skip positions already marked correct
            if (targetCount[char] > 0) {        // letter exists but in wrong spot
                result[i] = "present";
                targetCount[char]--;            // reduce count so it cant be matched again
            }
        }
    });

    return result; // returns array like ["correct", "absent", "present", "absent", "absent"]
}

//react starts here

// Tile element (Slide 267)
// receives status directly from Row instead of calculating it
const Tile = (letter, status, index, rowIndex) => {
    return React.createElement(
        "div",
        {
            key: `tile-${rowIndex}-${index}`, // Unique key (Slide 285)
            className: `tile ${status}`
        },
        letter //Put the letter inside the <div>
    );
};

// Create the Row element (Slide 273)
const Row = (word, rowIndex) => {
    // split word into letters, or create empty 5-slot array if no word (Slide 152 - split)
    const letters = word ? word.split("") : ["", "", "", "", ""];

    // get the full result array for this word using getStatus (Slide 283)
    // if word is empty, fill with empty strings so no color classes are applied
    const result = word ? getStatus(word, ANSWER) : ["", "", "", "", ""];

    return React.createElement(
        "div",
        { key: `row-${rowIndex}`, className: "row" },
        // use .map() to construct child elements (Slide 283)
        letters.map((char, charIndex) => Tile(char, result[charIndex], charIndex, rowIndex))
        // map() 2nd parameter (charIndex) used as unique key inside Tile (Slide 285)
    );
};

// create the Keyboard element
// A set of child elements represented as a list (Slide 280)
const Keyboard = () => {
    const letters = "QWERTYUIOPASDFGHJKLZXCVBNM".split("");

    // build a flat array of all guessed letters from all rows (Slide 280)
    // e.g. ["M","I","G","H","T","F","L","O","O","D",...]
    const guessedLetters = GUESSES.join("").split("");

    return React.createElement(
        "div",
        { className: "keyboard" },
        // use .map() to construct child elements (Slide 283)
        letters.map((letter) => {

            // find what index this letter appears at in any guess
            const guessIndex = guessedLetters.indexOf(letter);

            // if letter hasnt been guessed, status is "" so no color class applied
            // if it has been guessed, getStatus() returns correct/present/absent
            const status = guessIndex !== -1 ? getStatus(
                GUESSES[Math.floor(guessIndex / 5)],    // which guess word this letter came from
                ANSWER
            )[guessIndex % 5] : "";                     // which position in that word

            return React.createElement(
                "div",
                // apply the status class alongside "key" (Slide 285 - unique key)
                { key: `key-${letter}`, className: `key ${status}` },
                letter
            );
        })
    );
};

// main container
const App = React.createElement(
    "div",
    null,
    React.createElement("h1", null, "WORDLE REDUX"),
    // Render the board (Slide 283 - map to generate child elements)
    React.createElement(
        "div",
        { className: "board" },
        GUESSES.map((word, i) => Row(word, i))
    ),
    React.createElement("h2", null, "Used Letters"),
    React.createElement(Keyboard, null)

);

// Render to the Page (Slide 265 & 268)
const myroot = ReactDOM.createRoot(document.querySelector("#myapp"));
myroot.render(App);