// Rick-tionary UI Controller - Italian Edition

class UIController {
  constructor() {
    this.players = [];
    this.currentAudio = null;
    this.idleTimer = null;
    this.idleTimeout = 15000; // 15 seconds before nagging
    this.konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'KeyB', 'KeyA'];
    this.konamiIndex = 0;
    this.bindElements();
    this.bindEvents();
    this.initMusicPlayer();
    this.initKonamiCode();
    this.initConfetti();
  }

  // Cache DOM elements
  bindElements() {
    // Screens
    this.screens = {
      start: document.getElementById('start-screen'),
      playerSetup: document.getElementById('player-setup-screen'),
      game: document.getElementById('game-screen'),
      results: document.getElementById('results-screen'),
      loading: document.getElementById('loading-screen')
    };

    // Start screen
    this.soloBtn = document.getElementById('solo-btn');
    this.multiplayerBtn = document.getElementById('multiplayer-btn');

    // Player setup
    this.playerNameInput = document.getElementById('player-name-input');
    this.addPlayerBtn = document.getElementById('add-player-btn');
    this.playerList = document.getElementById('player-list');
    this.playerCountMsg = document.getElementById('player-count-msg');
    this.backToMenuBtn = document.getElementById('back-to-menu-btn');
    this.startMultiplayerBtn = document.getElementById('start-multiplayer-btn');

    // Game screen
    this.questionNumber = document.getElementById('question-number');
    this.questionTotal = document.getElementById('question-total');
    this.currentPlayerDisplay = document.getElementById('current-player-display');
    this.currentScore = document.getElementById('current-score');
    this.definitionText = document.getElementById('definition-text');
    this.answersContainer = document.getElementById('answers-container');
    this.answerBtns = document.querySelectorAll('.answer-btn');
    this.feedbackContainer = document.getElementById('feedback-container');
    this.feedbackMessage = document.getElementById('feedback-message');
    this.correctAnswerReveal = document.getElementById('correct-answer-reveal');
    this.nextQuestionBtn = document.getElementById('next-question-btn');

    // Results screen
    this.resultsTitle = document.getElementById('results-title');
    this.resultsSubtitle = document.getElementById('results-subtitle');
    this.winnerAnnouncement = document.getElementById('winner-announcement');
    this.finalScores = document.getElementById('final-scores');
    this.playAgainBtn = document.getElementById('play-again-btn');
    this.mainMenuBtn = document.getElementById('main-menu-btn');

    // Loading screen
    this.loadingMessage = document.getElementById('loading-message');

    // Music
    this.musicToggle = document.getElementById('music-toggle');
    this.musicMenu = document.getElementById('music-menu');
    this.musicChoices = document.querySelectorAll('.music-choice');
    this.deanAudio = document.getElementById('dean-audio');
    this.primaAudio = document.getElementById('prima-audio');

    // Fun extras
    this.idleNag = document.getElementById('idle-nag');
    this.confettiCanvas = document.getElementById('confetti-canvas');
    this.konamiCelebration = document.getElementById('konami-celebration');
    this.konamiDismiss = document.getElementById('konami-dismiss');
  }

  // Bind event listeners
  bindEvents() {
    // Start screen
    this.soloBtn.addEventListener('click', () => this.startSoloGame());
    this.multiplayerBtn.addEventListener('click', () => this.showPlayerSetup());

    // Player setup
    this.addPlayerBtn.addEventListener('click', () => this.addPlayer());
    this.playerNameInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') this.addPlayer();
    });
    this.backToMenuBtn.addEventListener('click', () => this.showScreen('start'));
    this.startMultiplayerBtn.addEventListener('click', () => this.startMultiplayerGame());

    // Game screen
    this.answerBtns.forEach((btn, index) => {
      btn.addEventListener('click', () => this.handleAnswer(index));
    });
    this.nextQuestionBtn.addEventListener('click', () => this.nextQuestion());

    // Results screen
    this.playAgainBtn.addEventListener('click', () => this.playAgain());
    this.mainMenuBtn.addEventListener('click', () => this.goToMainMenu());

    // Konami dismiss
    this.konamiDismiss.addEventListener('click', () => {
      this.konamiCelebration.classList.add('hidden');
    });
  }

  // ============ KONAMI CODE ============
  initKonamiCode() {
    document.addEventListener('keydown', (e) => {
      if (e.code === this.konamiCode[this.konamiIndex]) {
        this.konamiIndex++;
        if (this.konamiIndex === this.konamiCode.length) {
          this.triggerKonami();
          this.konamiIndex = 0;
        }
      } else {
        this.konamiIndex = 0;
      }
    });
  }

  triggerKonami() {
    // Show celebration
    this.konamiCelebration.classList.remove('hidden');

    // Fire lots of confetti!
    this.fireConfetti();
    setTimeout(() => this.fireConfetti(), 300);
    setTimeout(() => this.fireConfetti(), 600);
  }

  // ============ CONFETTI SYSTEM ============
  initConfetti() {
    this.confettiCtx = this.confettiCanvas.getContext('2d');
    this.confettiPieces = [];
    this.resizeConfettiCanvas();
    window.addEventListener('resize', () => this.resizeConfettiCanvas());
  }

  resizeConfettiCanvas() {
    this.confettiCanvas.width = window.innerWidth;
    this.confettiCanvas.height = window.innerHeight;
  }

  fireConfetti() {
    // Italian tricolor: green, white, red
    const colors = ['#009246', '#F1F2F1', '#CE2B37'];

    // Create confetti pieces
    for (let i = 0; i < 100; i++) {
      this.confettiPieces.push({
        x: Math.random() * this.confettiCanvas.width,
        y: -20,
        size: Math.random() * 10 + 5,
        color: colors[Math.floor(Math.random() * colors.length)],
        speedY: Math.random() * 3 + 2,
        speedX: Math.random() * 4 - 2,
        rotation: Math.random() * 360,
        rotationSpeed: Math.random() * 10 - 5
      });
    }

    // Start animation if not already running
    if (!this.confettiAnimating) {
      this.confettiAnimating = true;
      this.animateConfetti();
    }
  }

  animateConfetti() {
    this.confettiCtx.clearRect(0, 0, this.confettiCanvas.width, this.confettiCanvas.height);

    this.confettiPieces = this.confettiPieces.filter(piece => {
      piece.y += piece.speedY;
      piece.x += piece.speedX;
      piece.rotation += piece.rotationSpeed;

      // Draw confetti piece
      this.confettiCtx.save();
      this.confettiCtx.translate(piece.x, piece.y);
      this.confettiCtx.rotate(piece.rotation * Math.PI / 180);
      this.confettiCtx.fillStyle = piece.color;
      this.confettiCtx.fillRect(-piece.size / 2, -piece.size / 2, piece.size, piece.size * 0.6);
      this.confettiCtx.restore();

      // Keep if still on screen
      return piece.y < this.confettiCanvas.height + 20;
    });

    if (this.confettiPieces.length > 0) {
      requestAnimationFrame(() => this.animateConfetti());
    } else {
      this.confettiAnimating = false;
    }
  }

  // ============ IDLE NAG SYSTEM ============
  startIdleTimer() {
    this.clearIdleTimer();
    this.idleTimer = setTimeout(() => {
      this.showIdleNag();
    }, this.idleTimeout);
  }

  clearIdleTimer() {
    if (this.idleTimer) {
      clearTimeout(this.idleTimer);
      this.idleTimer = null;
    }
    this.hideIdleNag();
  }

  showIdleNag() {
    const nagMessages = [
      "Yo, Pat! I'm ready to pass out over here!",
      "Would you come on?!",
      "What are you waiting for, Christmas?",
      "Madonna! Pick an answer already!",
      "Are you making tea or what?",
      "Jesus Criminize, let's GO!",
      "I'm gonna do my nah nahs at this rate!",
      "Even an Irishman would've answered by now!"
    ];
    this.idleNag.textContent = nagMessages[Math.floor(Math.random() * nagMessages.length)];
    this.idleNag.classList.remove('hidden');
  }

  hideIdleNag() {
    this.idleNag.classList.add('hidden');
  }

  // Initialize music player
  initMusicPlayer() {
    this.musicToggle.addEventListener('click', () => {
      this.musicMenu.classList.toggle('hidden');
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.music-player')) {
        this.musicMenu.classList.add('hidden');
      }
    });

    this.musicChoices.forEach(btn => {
      btn.addEventListener('click', () => {
        const track = btn.dataset.track;
        this.playMusic(track);
        this.musicMenu.classList.add('hidden');
      });
    });
  }

  // Play music
  playMusic(track) {
    // Stop any currently playing audio
    if (this.currentAudio) {
      this.currentAudio.pause();
      this.currentAudio.currentTime = 0;
    }

    if (track === 'stop') {
      this.currentAudio = null;
      return;
    }

    if (track === 'dean') {
      this.currentAudio = this.deanAudio;
    } else if (track === 'prima') {
      this.currentAudio = this.primaAudio;
    }

    if (this.currentAudio) {
      this.currentAudio.volume = 0.3;
      this.currentAudio.play().catch(() => {
        // Autoplay blocked, that's fine
        console.log('Music autoplay blocked - user needs to interact first');
      });
    }
  }

  // Show a specific screen
  showScreen(screenName) {
    Object.values(this.screens).forEach(screen => {
      screen.classList.remove('active');
    });
    this.screens[screenName].classList.add('active');

    // Clear idle timer when leaving game screen
    if (screenName !== 'game') {
      this.clearIdleTimer();
    }
  }

  // Show loading screen with custom message, then transition to next screen
  showLoadingThen(nextScreen, callback, duration = 1500) {
    this.loadingMessage.textContent = this.getRandomLoadingMessage();
    this.showScreen('loading');

    setTimeout(() => {
      this.showScreen(nextScreen);
      if (callback) callback();
    }, duration);
  }

  // Get random loading message
  getRandomLoadingMessage() {
    const messages = [
      "Mangia, mangia...",
      "Twirling the pasta...",
      "Consulting with Nonna...",
      "Adding more garlic...",
      "Checking if dinner came good...",
      "Waking up from nah nahs...",
      "Passing the sweeper...",
      "Knockin' it out...",
      "Molto bene!",
      "One moment, chooch...",
      "Hold on, stunod...",
      "Warming up the gravy...",
      "That's amore!",
      "Aspetta un momento...",
      "Getting the macaroni ready..."
    ];
    return messages[Math.floor(Math.random() * messages.length)];
  }

  // Start solo game
  startSoloGame() {
    this.showLoadingThen('game', () => {
      const question = game.startGame('solo');
      this.displayQuestion(question);
    });
  }

  // Show player setup screen
  showPlayerSetup() {
    this.players = [];
    this.playerList.innerHTML = '';
    this.playerNameInput.value = '';
    this.updatePlayerSetupUI();
    this.showScreen('playerSetup');
    this.playerNameInput.focus();
  }

  // Add a player
  addPlayer() {
    const name = this.playerNameInput.value.trim();
    if (name && !this.players.includes(name)) {
      this.players.push(name);
      this.renderPlayerList();
      this.playerNameInput.value = '';
      this.playerNameInput.focus();
      this.updatePlayerSetupUI();
    }
  }

  // Remove a player
  removePlayer(index) {
    this.players.splice(index, 1);
    this.renderPlayerList();
    this.updatePlayerSetupUI();
  }

  // Render the player list with Italian flair
  renderPlayerList() {
    const nicknames = ['', ' (the stunod)', ' (probably Irish)', ' (a real tomato)', ' (knocking it out)', ' (chiacchierone)'];

    this.playerList.innerHTML = this.players.map((name, index) => {
      const nickname = index > 0 ? nicknames[index % nicknames.length] : '';
      return `
        <li>
          <span>${name}${nickname}</span>
          <button onclick="ui.removePlayer(${index})" title="Fuori! (Remove)">×</button>
        </li>
      `;
    }).join('');
  }

  // Update player setup UI state with humor
  updatePlayerSetupUI() {
    const count = this.players.length;
    this.startMultiplayerBtn.disabled = count < 2;

    if (count === 0) {
      this.playerCountMsg.textContent = "Add at least 2 players (we're not animals)";
    } else if (count === 1) {
      this.playerCountMsg.textContent = "Add 1 more player, chooch!";
    } else if (count === 2) {
      this.playerCountMsg.textContent = "Now we're talkin'! Ready to go!";
    } else if (count === 3) {
      this.playerCountMsg.textContent = "Tre amici! A real party now!";
    } else {
      this.playerCountMsg.textContent = `Mamma mia! ${count} knuckleheads ready!`;
    }
  }

  // Start multiplayer game
  startMultiplayerGame() {
    if (this.players.length >= 2) {
      this.showLoadingThen('game', () => {
        const question = game.startGame('multiplayer', [...this.players]);
        this.displayQuestion(question);
      });
    }
  }

  // Display a question
  displayQuestion(question) {
    // Update header
    this.questionNumber.textContent = `Question ${question.questionNumber}`;
    this.questionTotal.textContent = `of ${question.totalQuestions}`;
    this.currentScore.textContent = game.getCurrentScore();

    // Show current player in multiplayer with Italian flair
    if (game.mode === 'multiplayer') {
      const playerIntros = [
        `Yo, ${question.currentPlayer}!`,
        `${question.currentPlayer}'s turn!`,
        `Andiamo, ${question.currentPlayer}!`,
        `Let's go, ${question.currentPlayer}!`,
        `${question.currentPlayer}, you're up!`
      ];
      this.currentPlayerDisplay.textContent = playerIntros[Math.floor(Math.random() * playerIntros.length)];
    } else {
      this.currentPlayerDisplay.textContent = '';
    }

    // Display definition
    this.definitionText.textContent = question.definition;

    // Display answer options
    this.answerBtns.forEach((btn, index) => {
      btn.textContent = question.options[index].term;
      btn.disabled = false;
      btn.className = 'answer-btn';
    });

    // Hide feedback
    this.feedbackContainer.classList.add('hidden');

    // Start idle timer
    this.startIdleTimer();
  }

  // Handle answer selection
  handleAnswer(selectedIndex) {
    // Clear idle timer - they answered!
    this.clearIdleTimer();

    // Disable all buttons
    this.answerBtns.forEach(btn => btn.disabled = true);

    // Submit answer and get result
    const result = game.submitAnswer(selectedIndex);

    // Update score display
    this.currentScore.textContent = result.newScore;

    // Get current question for checking correct answer
    const currentQuestion = game.questions[game.currentQuestionIndex];

    // Show visual feedback on buttons
    this.answerBtns.forEach((btn, index) => {
      const option = currentQuestion.options[index];
      if (option.isCorrect) {
        btn.classList.add('correct');
      } else if (index === selectedIndex) {
        btn.classList.add('incorrect');
        btn.classList.add('shake');
      }
    });

    // Show feedback message
    this.showFeedback(result);
  }

  // Show feedback after answer
  showFeedback(result) {
    this.feedbackContainer.classList.remove('hidden');

    if (result.isCorrect) {
      this.feedbackMessage.textContent = this.getCorrectMessage();
      this.feedbackMessage.className = 'feedback-message correct';
      this.correctAnswerReveal.textContent = `+${result.points} points! Bravissimo!`;

      // Add bounce animation
      this.feedbackMessage.classList.add('bounce');

      // Fire confetti for correct answer!
      this.fireConfetti();
    } else {
      this.feedbackMessage.textContent = this.getIncorrectMessage();
      this.feedbackMessage.className = 'feedback-message incorrect';
      this.correctAnswerReveal.textContent = `The correct answer was: "${result.correctTerm}"`;
    }

    // Update button text for last question
    if (game.currentQuestionIndex === game.questions.length - 1) {
      this.nextQuestionBtn.textContent = "Finito! See Results";
    } else {
      this.nextQuestionBtn.textContent = "Avanti! (Next)";
    }
  }

  // Get random correct message - heavy on the Rick-tionary references
  getCorrectMessage() {
    const messages = [
      "Came Good!",
      "Yeah, Right! ...wait, that means you got it!",
      "Molto bene!",
      "That's amore!",
      "You're knockin' it out!",
      "Bravissimo!",
      "Solubrious! Very solubrious!",
      "Madonna! You got it!",
      "Perfetto!",
      "Now THAT came good!",
      "You're no chooch!",
      "Bellissimo!",
      "Ecco! That's the one!",
      "Not bad for an Irishman!",
      "Your Mother would be proud!"
    ];
    return messages[Math.floor(Math.random() * messages.length)];
  }

  // Get random incorrect message - also heavy on Rick-tionary
  getIncorrectMessage() {
    const messages = [
      "You Gotta Good Case!",
      "What a chooch!",
      "Stunod!",
      "Jesus Criminize!",
      "What are you supposed to represent?",
      "Madonna mia!",
      "Like picking fly shit out of pepper!",
      "Mamma mia, that's wrong!",
      "Assy Bastard!",
      "What the Christ?",
      "Even an Irishman knows that!",
      "Go do your nah nahs...",
      "That's about as useful as tits on a bull!",
      "Cuandamos all you want, it's still wrong!",
      "Thickheaded!",
      "You're trettin' on my last nerve!"
    ];
    return messages[Math.floor(Math.random() * messages.length)];
  }

  // Move to next question with loading transition
  nextQuestion() {
    const nextQ = game.nextQuestion();

    if (nextQ === null) {
      // Game over - show loading then results
      this.showLoadingThen('results', () => {
        this.showResults();
      }, 2000);
    } else {
      // Show quick loading animation between questions
      this.showLoadingThen('game', () => {
        this.displayQuestion(nextQ);
      }, 1200);
    }
  }

  // Show results screen with Italian flair
  showResults() {
    const results = game.getResults();

    // Set title
    if (results.mode === 'solo') {
      this.resultsTitle.textContent = 'Finito!';
    } else {
      this.resultsTitle.textContent = 'La Classifica!';
    }

    // Winner announcement with Italian expressions
    if (results.mode === 'multiplayer') {
      if (results.isTie) {
        this.winnerAnnouncement.textContent = `Mamma mia! It's a tie!`;
        this.resultsSubtitle.textContent = `${results.winners.join(' & ')} - You're both NOT choochs!`;
      } else {
        const winner = results.winners[0];
        this.winnerAnnouncement.textContent = `${winner} wins!`;
        this.resultsSubtitle.textContent = this.getWinnerComment(winner);
      }
    } else {
      const score = results.players[0].score;
      const maxScore = game.questionsPerRound * 100;
      const percentage = Math.round((score / maxScore) * 100);

      this.winnerAnnouncement.textContent = `${score} points (${percentage}%)`;
      this.resultsSubtitle.textContent = this.getSoloComment(percentage);
    }

    // Render scores
    this.finalScores.innerHTML = results.players.map((player, index) => `
      <div class="score-row ${player.isWinner ? 'winner' : ''}">
        <span class="player-name">${index === results.players.length - 1 && results.players.length > 1 ? '🥄 ' : ''}${player.name}</span>
        <span class="player-score">${player.score} pts</span>
      </div>
    `).join('');

    // Celebrate with confetti!
    this.fireConfetti();
    setTimeout(() => this.fireConfetti(), 500);
  }

  // Get comment for multiplayer winner
  getWinnerComment(name) {
    const comments = [
      `${name} really came good!`,
      `${name} was knockin' it out!`,
      `${name} - not a stunod after all!`,
      `Bravissimo, ${name}!`,
      `${name} knows their Rick-tionary!`,
      `${name}'s been doing their homework at the house!`,
      `The rest of youse? Bunch of knuckleheads.`
    ];
    return comments[Math.floor(Math.random() * comments.length)];
  }

  // Get comment based on solo score percentage
  getSoloComment(percentage) {
    if (percentage === 100) {
      return "Perfetto! You're no chooch!";
    } else if (percentage >= 80) {
      return "Molto bene! That came good!";
    } else if (percentage >= 60) {
      return "Serviceable. Good enough for you.";
    } else if (percentage >= 40) {
      return "Eh, you could use some more time at the house.";
    } else if (percentage >= 20) {
      return "Jesus Criminize! Are you even Italian?";
    } else {
      return "Madonna! Go do your nah nahs and try again.";
    }
  }

  // Play again with same settings
  playAgain() {
    if (game.mode === 'solo') {
      this.startSoloGame();
    } else {
      this.showLoadingThen('game', () => {
        const question = game.startGame('multiplayer', [...game.players]);
        this.displayQuestion(question);
      });
    }
  }

  // Go back to main menu
  goToMainMenu() {
    this.players = [];
    this.showScreen('start');
  }
}

// Initialize UI when DOM is ready
let ui;
document.addEventListener('DOMContentLoaded', () => {
  ui = new UIController();
});
