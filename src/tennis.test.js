const TennisScore = require('../src/tennis');

describe('Tennis Score Tests', () => {
  test('El marcador al inicio del set debe ser Love-Love', () => {
    const score = new TennisScore();
    expect(score.getScore()).toBe('Love-Love');
  });
});
