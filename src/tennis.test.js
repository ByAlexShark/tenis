const TennisScore = require('../src/tennis');

describe('Tennis Score Tests', () => {
  test('El marcador al inicio del set debe ser Love-Love', () => {
    const score = new TennisScore();
    expect(score.getScore()).toBe('Love-Love');
  });

  test('Cuando el Jugador 1 anota, el marcador debe ser 15-Love', () => {
    const score = new TennisScore();
    score.player1Scores();
    expect(score.getScore()).toBe('15-Love');
  });

  test('Cuando el Jugador 2 anota después de que el Jugador 1 anote, el marcador debe ser 15-15', () => {
    const score = new TennisScore();
    score.player1Scores();
    score.player2Scores();
    expect(score.getScore()).toBe('15-15');
  });

  test('Cuando ambos jugadores lleguen a 40-40, el marcador debe ser Deuce', () => {
    const score = new TennisScore();
    score.player1Scores(); // 15
    score.player2Scores(); // 15
    score.player1Scores(); // 30
    score.player2Scores(); // 30
    score.player1Scores(); // 40
    score.player2Scores(); // 40
    expect(score.getScore()).toBe('Deuce');
  });
});
