# Simple Wordle Clone (JavaScript)

A **very simple Wordle-style game** built with plain **HTML, CSS, and JavaScript**.  
It picks a random word from `word.txt` and lets you guess in up to 6 tries.

---

## 📥 Clone the Repository

    git clone https://github.com/your-username/your-repo.git
    cd your-repo

---

## 🚀 How to Run

1. Make sure Node.js is installed.
2. Install a simple static server:

    npm install -g http-server

3. Start the game:

    npm run test

4. Open in your browser:

    http://localhost:8080

---

## 📂 Project Structure

    .
    ├── index.html   # Main HTML page
    ├── script.js    # Game logic
    ├── word.txt     # Word list used for answers
    └── README.md

---

## 🎮 Controls

- Letters (a–z): fill tiles in the current row
- Enter: submit your guess
- Backspace: delete the last letter

Color meaning:
- 🟩 Green — correct letter, correct position
- 🟨 Yellow — correct letter, wrong position
- ⬛ Gray — letter not in the word

---

## 🧰 package.json (needed for `npm run test`)

Add this to your `package.json` if you don’t have one:

    {
      "name": "simple-wordle",
      "version": "1.0.0",
      "private": true,
      "scripts": {
        "test": "http-server"
      }
    }

---

## ⚠️ Note

Because the game uses `fetch('word.txt')`, you must run it via a local server (like `http-server`). Opening `index.html` directly with `file://` will block the request.
