class TennisScore {
  constructor() {
    this.player1Score = 0;
    this.player2Score = 0;
  }

  getScore() {
    if (this.player1Score >= 3 && this.player2Score >= 3) {
      if (this.player1Score === this.player2Score) {
        return 'Deuce';
      }
    }

    let score = '';
    score += this.scoreToString(this.player1Score) + '-';
    score += this.scoreToString(this.player2Score);
    return score;
  }

  scoreToString(score) {
    switch (score) {
      case 0: return 'Love';
      case 1: return '15';
      case 2: return '30';
      case 3: return '40';
      default: return '';
    }
  }

  player1Scores() {
    this.player1Score++;
  }

  player2Scores() {
    this.player2Score++;
  }
}

module.exports = TennisScore;
