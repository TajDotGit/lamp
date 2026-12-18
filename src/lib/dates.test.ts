import { daysUntil } from './dates';

describe('daysUntil', () => {
  it('counts calendar days', () => {
    expect(daysUntil(new Date(2027, 5, 1), new Date(2027, 4, 30, 23, 59))).toBe(2);
  });
  it('never goes negative', () => {
    expect(daysUntil(new Date(2020, 0, 1), new Date(2027, 0, 1))).toBe(0);
  });
});
