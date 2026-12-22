

# Game Project

A simple browser-based game website built with **HTML, SCSS/CSS, and JavaScript**. This project is designed as a learning exercise to practice front-end development, game logic, responsive layouts, and interactive user experiences.

## Overview

This project is a mini game website where the player can choose and play different games through a simple web interface.

The project demonstrates how to combine:

* **HTML** for page structure
* **SCSS/CSS** for styling and layout
* **JavaScript** for game logic and interaction

## Games

The website currently includes:

* **Rock Paper Scissors** – Play against the computer.
* **Tic-Tac-Toe** – Choose X or O and play against the computer.

Additional games can be added to the website in the future.

## Features

* Responsive game layout
* Interactive buttons and game boards
* User input
* Game logic using JavaScript
* Score and game-status tracking
* Light and dark color themes
* Interactive UI elements
* Separate pages for different games

## Project Structure

```text
game_project_lab_2/
│
├── html-pages/
│   ├── games.html
│   ├── index.html
│   ├── rps.html
│   └── tic-tac-toe.html
│
├── images/
│
├── js/
│   ├── main.js
│   ├── rps.js
│   └── tic-tac-toe.js
│
├── misc/
│   ├── color-palette.png
│   └── sketch.png
│
├── style/
│   ├── style.css
│   ├── style.css.map
│   └── style.scss
│
└── README.md
```

## How to Run

1. Open the project folder in your code editor.
2. Open `index.html` in a browser, or run the project using a local web server.
3. If using Python, open a terminal in the project folder and run:

```bash
python -m http.server 8000
```

4. Open the following address in your browser:

```text
http://localhost:8000
```

## How to Play

1. Start the website from `index.html`.
2. Enter your name.
3. Continue to the game list.
4. Choose a game.
5. Follow the instructions displayed on the game page.
6. Use the buttons and other interactive elements to play.

## Controls

Controls depend on the game being played.

### Rock Paper Scissors

* Select Rock, Paper, or Scissors.
* The computer makes a random choice.
* The result is displayed on the screen.

### Tic-Tac-Toe

* Choose whether you want to play as **X** or **O**.
* Click an empty square on the game board to make your move.
* The computer makes its move.
* The game checks for a winner or a draw.
* Use the restart button to start a new game.

## Customization

You can extend the project by:

* Changing colors and layouts in `style.scss`
* Modifying game logic in the JavaScript files
* Updating text and page structure in the HTML files
* Adding new games
* Adding animations and sound effects
* Improving the responsive design
* Adding additional game states and scoring systems

## Learning Goals

This project helps practice:

* DOM manipulation
* JavaScript variables and functions
* Event handling
* Conditional statements
* Loops
* Game-state management
* HTML structure
* CSS/SCSS styling
* CSS Grid and Flexbox
* Responsive web design
* Basic UI/UX principles

## Notes

This is a mini-project created for educational purposes. The project can be expanded with additional games, improved game logic, animations, sound effects, and other interactive features.

## License

This project is for educational use and can be modified freely for learning purposes.
