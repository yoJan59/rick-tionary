// Rick-tionary Game Logic

class RickTionaryGame {
  constructor() {
    this.mode = null; // 'solo' or 'multiplayer'
    this.players = [];
    this.currentPlayerIndex = 0;
    this.questions = [];
    this.currentQuestionIndex = 0;
    this.questionsPerRound = 10;
    this.scores = {};
    this.usedTerms = new Set();
  }

  // Initialize a new game
  startGame(mode, players = []) {
    this.mode = mode;
    this.players = mode === 'solo' ? ['Player'] : players;
    this.currentPlayerIndex = 0;
    this.currentQuestionIndex = 0;
    this.scores = {};
    this.usedTerms = new Set();

    // Initialize scores for all players
    this.players.forEach(player => {
      this.scores[player] = 0;
    });

    // Generate questions
    this.questions = this.generateQuestions();

    return this.getCurrentQuestion();
  }

  // Generate a set of questions for the round
  generateQuestions() {
    const questions = [];
    const availableTerms = [...rickTionary];

    // Shuffle the terms
    this.shuffleArray(availableTerms);

    // Take the first N terms for questions
    const questionTerms = availableTerms.slice(0, this.questionsPerRound);

    questionTerms.forEach(correctTerm => {
      // Get 3 wrong answers
      const wrongAnswers = availableTerms
        .filter(t => t.term !== correctTerm.term)
        .slice(0, 3);

      // Create answer options (1 correct + 3 wrong)
      const options = [
        { term: correctTerm.term, isCorrect: true },
        ...wrongAnswers.map(t => ({ term: t.term, isCorrect: false }))
      ];

      // Shuffle the options
      this.shuffleArray(options);

      questions.push({
        definition: correctTerm.definition,
        correctTerm: correctTerm.term,
        pronunciation: correctTerm.pronunciation,
        options: options
      });
    });

    return questions;
  }

  // Fisher-Yates shuffle
  shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }

  // Get the current question
  getCurrentQuestion() {
    if (this.currentQuestionIndex >= this.questions.length) {
      return null;
    }
    return {
      ...this.questions[this.currentQuestionIndex],
      questionNumber: this.currentQuestionIndex + 1,
      totalQuestions: this.questions.length,
      currentPlayer: this.getCurrentPlayer()
    };
  }

  // Get current player
  getCurrentPlayer() {
    return this.players[this.currentPlayerIndex];
  }

  // Get current player's score
  getCurrentScore() {
    return this.scores[this.getCurrentPlayer()];
  }

  // Submit an answer
  submitAnswer(selectedIndex) {
    const question = this.questions[this.currentQuestionIndex];
    const selectedOption = question.options[selectedIndex];
    const isCorrect = selectedOption.isCorrect;

    if (isCorrect) {
      this.scores[this.getCurrentPlayer()] += 100;
    }

    return {
      isCorrect,
      correctTerm: question.correctTerm,
      selectedTerm: selectedOption.term,
      points: isCorrect ? 100 : 0,
      newScore: this.scores[this.getCurrentPlayer()]
    };
  }

  // Move to next question
  nextQuestion() {
    // In multiplayer, rotate to next player
    if (this.mode === 'multiplayer') {
      this.currentPlayerIndex = (this.currentPlayerIndex + 1) % this.players.length;
    }

    this.currentQuestionIndex++;

    if (this.currentQuestionIndex >= this.questions.length) {
      return null; // Game over
    }

    return this.getCurrentQuestion();
  }

  // Check if game is over
  isGameOver() {
    return this.currentQuestionIndex >= this.questions.length;
  }

  // Get final results
  getResults() {
    // Sort players by score (descending)
    const sortedPlayers = [...this.players].sort(
      (a, b) => this.scores[b] - this.scores[a]
    );

    const winner = sortedPlayers[0];
    const highScore = this.scores[winner];

    // Check for ties
    const winners = sortedPlayers.filter(p => this.scores[p] === highScore);

    return {
      mode: this.mode,
      players: sortedPlayers.map(player => ({
        name: player,
        score: this.scores[player],
        isWinner: this.scores[player] === highScore
      })),
      winners: winners,
      isTie: winners.length > 1
    };
  }

  // Get all scores
  getAllScores() {
    return { ...this.scores };
  }
}

// Create global game instance
const game = new RickTionaryGame();
