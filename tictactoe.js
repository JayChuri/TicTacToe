const game_board = (() => {
  // Create an array that represents the board (initially filled with '1')
  let board = ["1", "1", "1", "1", "1", "1", "1", "1", "1"];

  // Function to set the value at a specific position on the board
  const placeMarker = (position, which_char) => {
    board[position] = which_char;
  };

  const getBoard = () => board;

  // Function to get the value at a specific position on the board
  const getCellValue = (position) => board[position];

  const resetGameBoard = () => {
    board = ["1", "1", "1", "1", "1", "1", "1", "1", "1"];
  };

  return { placeMarker, getCellValue, resetGameBoard, getBoard };
})();

function game(player1Name, player2Name) {
  const winning_positions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  let player1Marker = "X";
  let player2Marker = "O";
  let player1points = 0;
  let player2points = 0;

  const getPlayer1Name = () => player1Name;
  const getPlayer2Name = () => player2Name;
  const getPlayer1Points = () => player1points;
  const getPlayer2Points = () => player2points;

  const getPlayer1Marker = () => player1Marker;
  const getPlayer2Marker = () => player2Marker;

  const swapMarker = () => {
    player1Marker = player1Marker === "X" ? "O" : "X";
    player2Marker = player2Marker === "X" ? "O" : "X";
  };

  const getPlayerNameFromMarker = (marker) => {
    return player1Marker === marker ? player1Name : player2Name;
  };

  const checkIfGameWon = (marker) => {
    for (let winning_position of winning_positions) {
      let result = true;
      for (let position of winning_position) {
        if (game_board.getCellValue(position) !== marker) {
          result = false;
          break;
        }
      }

      if (result) {
        if (player1Marker === marker) player1points++;
        else player2points++;
        return true;
      }
    }

    return false;
  };

  const checkIfGameDraw = () => {
    let board = game_board.getBoard();
    if (board.includes("1")) {
      return false;
    }
    return true;
  };

  return {
    getPlayer1Points,
    getPlayer2Points,
    getPlayer1Marker,
    getPlayer2Marker,
    swapMarker,
    getPlayer1Name,
    getPlayer2Name,
    checkIfGameWon,
    checkIfGameDraw,
    getPlayerNameFromMarker,
  };
}

const display_controller = (() => {
  // Select the game board container
  const gameBoard = document.querySelector(".game_board");
  const X_innerhtml = '<span class="red_text">X</span>';
  const O_innerhtml = '<span class="green_text">O</span>';
  const message_label = document.querySelector(".message_label");
  const player1Label = document.querySelector(".player1Lable");
  const player2Label = document.querySelector(".player2Lable");
  const player1PointsLabel = document.querySelector(".player1Points");
  const player2PointsLabel = document.querySelector(".player2Points");
  const continueBoard = document.querySelector(".continue_board");
  const continueButton = document.querySelector(".continue");
  const endGameButton = document.querySelector(".end_game");

  let currentMarker;
  let game1;
  let gameWon = false;
  let gameDraw = false;

  const startGame = (player1, player2) => {
    game1 = game(player1, player2);
    display_controller.resetGameBoard();
    player1Label.innerHTML = player1;
    player2Label.innerHTML = player2;
    player1PointsLabel.innerHTML = game1.getPlayer1Points();
    player2PointsLabel.innerHTML = game1.getPlayer2Points();
  };

  const continueGame = () => {
    game1.swapMarker();
    display_controller.resetGameBoard();
    console.log(game1.getPlayer1Marker() + " " + game1.getPlayer2Marker());
  };

  const resetGameBoard = () => {
    console.log("Play Button Cliked");
    currentMarker = "X";
    gameWon = false;
    gameDraw = false;
    message_label.innerHTML = `${game1.getPlayerNameFromMarker(
      currentMarker
    )}'s turn!`;
    // Get all buttons inside the .game_board div
    const buttons = document.querySelectorAll(".game_board button");
    game_board.resetGameBoard();
    // Loop through all the buttons and set their text to blank
    buttons.forEach((button) => {
      button.innerHTML = "";
    });
  };

  const setContinueBoardStyleDisplay = (display) => {
    continueBoard.style.display = display;
  };

  // Add an event listener to the game board
  gameBoard.addEventListener("click", function (event) {
    // Check if a button was clicked (event.target is the clicked element)
    if (event.target.tagName === "BUTTON") {
      // Access the class of the clicked button
      const get_button_class = "." + event.target.classList.toString();
      const position = parseInt(get_button_class.slice(-1));
      console.log("Button clicked:", position);
      // For example, clear the text of the clicked button
      if (game_board.getCellValue(position) === "1" && !gameWon && !gameDraw) {
        game_board.placeMarker(position, currentMarker);
        event.target.innerHTML =
          currentMarker === "X" ? X_innerhtml : O_innerhtml;
        gameWon = game1.checkIfGameWon(currentMarker);
        gameDraw = game1.checkIfGameDraw();

        if (gameWon) {
          let winnerName = game1.getPlayerNameFromMarker(currentMarker);

          message_label.innerHTML = `${winnerName} wins the round!`;
          player1PointsLabel.innerHTML = `${game1.getPlayer1Points()}`;
          player2PointsLabel.innerHTML = `${game1.getPlayer2Points()}`;
          display_controller.setContinueBoardStyleDisplay("grid");
        } else if (gameDraw) {
          message_label.innerHTML = `Game Draw!`;
          display_controller.setContinueBoardStyleDisplay("grid");
        } else {
          currentMarker = currentMarker === "X" ? "O" : "X";
          message_label.innerHTML = `${game1.getPlayerNameFromMarker(
            currentMarker
          )}'s turn!`;
        }
      }
    }
  });

  //Add event listner to continue button
  continueButton.addEventListener("click", () => {
    display_controller.setContinueBoardStyleDisplay("none");
    display_controller.continueGame();
  });

  endGameButton.addEventListener("click", () =>{
    location.reload();
  });

  return { resetGameBoard, startGame, continueGame, setContinueBoardStyleDisplay };
})();

start();

function start() {
  const play_button = document.querySelector(".play_button");
  play_button.addEventListener("click", () => {
    play_button.style.display = "none";
    input_form.viewForm();
  });
}

const input_form = (() => {
  const form = document.querySelector(".player_form_container form");
  const startButton = document.querySelector(".start_game");
  const resetButton = document.querySelector(".reset_form");

  const viewForm = () => {
    form.style.display = "grid";
  };

  startButton.addEventListener("click", () => {
    // Get form values
    const player1 = document.getElementById("player1Name").value.trim();
    const player2 = document.getElementById("player2Name").value.trim();

    if (player1 && player2) {
      console.log(`Player 1: ${player1}, Player 2: ${player2}`);
      alert(`Starting game with:\nPlayer 1: ${player1}\nPlayer 2: ${player2}`);
      form.reset();
      form.style.display = "none";
      display_controller.startGame(player1, player2);
    } else {
      alert("Please enter both player names.");
    }
  });

  // Handle "Reset" button click
  resetButton.addEventListener("click", () => {
    form.reset(); // This resets all form inputs to their default values
  });

  return { viewForm };
})();