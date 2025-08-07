import { describe, it, expect } from 'vitest';
import { isEven } from '../src/isEven';

describe('isEven', () => {
  it('should return true for 4', () => {
    expect(isEven(4)).toBe(true);
  });

  it('should return false for 3', () => {
    expect(isEven(3)).toBe(false);
  });
});
