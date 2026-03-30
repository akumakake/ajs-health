import { getHealthStatus } from '../src/health';

describe('getHealthStatus', () => {
  test('should return "healthy" when health > 50', () => {
    expect(getHealthStatus({ health: 51 })).toBe('healthy');
    expect(getHealthStatus({ health: 100 })).toBe('healthy');
  });

  test('should return "wounded" when health between 15 and 50 inclusive', () => {
    expect(getHealthStatus({ health: 50 })).toBe('wounded');
    expect(getHealthStatus({ health: 30 })).toBe('wounded');
    expect(getHealthStatus({ health: 15 })).toBe('wounded');
  });

  test('should return "critical" when health < 15', () => {
    expect(getHealthStatus({ health: 14 })).toBe('critical');
    expect(getHealthStatus({ health: 0 })).toBe('critical');
  });
});