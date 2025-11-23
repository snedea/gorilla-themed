/**
 * Unit Tests for GorillaState
 */

import { describe, it, expect, beforeEach } from 'vitest';
import GorillaState from '../../src/models/GorillaState.js';
import { CONFIG } from '../../src/models/Config.js';

describe('GorillaState', () => {
  beforeEach(() => {
    // Reset state before each test
    GorillaState.state = {
      gorilla: {
        x: CONFIG.GORILLA.START_X,
        y: CONFIG.GORILLA.START_Y,
        state: 'idle',
        targetY: CONFIG.GORILLA.START_Y,
        jumpStartTime: null
      },
      ui: {
        muted: false,
        clicks: 0
      },
      game: {
        isRunning: false
      }
    };
  });

  describe('getState', () => {
    it('should return a copy of the state', () => {
      const state = GorillaState.getState();
      expect(state).toHaveProperty('gorilla');
      expect(state).toHaveProperty('ui');
      expect(state).toHaveProperty('game');
    });

    it('should return immutable state', () => {
      const state1 = GorillaState.getState();
      state1.gorilla.x = 999;
      const state2 = GorillaState.getState();
      expect(state2.gorilla.x).not.toBe(999);
    });
  });

  describe('setState', () => {
    it('should update state', () => {
      GorillaState.setState({
        gorilla: { x: 500 }
      });
      const state = GorillaState.getState();
      expect(state.gorilla.x).toBe(500);
    });

    it('should preserve other properties', () => {
      GorillaState.setState({
        gorilla: { x: 500 }
      });
      const state = GorillaState.getState();
      expect(state.gorilla.y).toBe(CONFIG.GORILLA.START_Y);
    });
  });

  describe('jump', () => {
    it('should set gorilla state to jumping', () => {
      GorillaState.jump();
      const state = GorillaState.getState();
      expect(state.gorilla.state).toBe('jumping');
    });

    it('should not jump if already jumping', () => {
      GorillaState.jump();
      const jumpTime1 = GorillaState.getState().gorilla.jumpStartTime;

      // Try to jump again
      GorillaState.jump();
      const jumpTime2 = GorillaState.getState().gorilla.jumpStartTime;

      expect(jumpTime1).toBe(jumpTime2);
    });

    it('should set jumpStartTime', () => {
      GorillaState.jump();
      const state = GorillaState.getState();
      expect(state.gorilla.jumpStartTime).not.toBeNull();
    });
  });

  describe('incrementClicks', () => {
    it('should increment click counter', () => {
      GorillaState.incrementClicks();
      expect(GorillaState.getState().ui.clicks).toBe(1);

      GorillaState.incrementClicks();
      expect(GorillaState.getState().ui.clicks).toBe(2);
    });
  });

  describe('toggleMute', () => {
    it('should toggle mute state', () => {
      expect(GorillaState.getState().ui.muted).toBe(false);

      GorillaState.toggleMute();
      expect(GorillaState.getState().ui.muted).toBe(true);

      GorillaState.toggleMute();
      expect(GorillaState.getState().ui.muted).toBe(false);
    });
  });

  describe('start', () => {
    it('should set game running state', () => {
      GorillaState.start();
      expect(GorillaState.getState().game.isRunning).toBe(true);
    });
  });
});
