/**
 * GorillaState - Central State Management
 * Reactive state store with event emission
 */

import { CONFIG, EVENTS } from './Config.js';

class GorillaState {
  constructor() {
    this.state = {
      gorilla: {
        x: CONFIG.GORILLA.START_X,
        y: CONFIG.GORILLA.START_Y,
        state: 'idle',  // 'idle', 'jumping', 'celebrating'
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

    // Event listeners
    this.listeners = new Map();
  }

  /**
   * Get current state (immutable copy)
   */
  getState() {
    return JSON.parse(JSON.stringify(this.state));
  }

  /**
   * Update state and emit change event
   */
  setState(updates) {
    // Deep merge updates
    this.state = {
      ...this.state,
      ...updates,
      gorilla: { ...this.state.gorilla, ...(updates.gorilla || {}) },
      ui: { ...this.state.ui, ...(updates.ui || {}) },
      game: { ...this.state.game, ...(updates.game || {}) }
    };

    this.emit(EVENTS.STATE_CHANGED, this.getState());
  }

  /**
   * Subscribe to state changes
   */
  on(event, callback) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, []);
    }
    this.listeners.get(event).push(callback);
  }

  /**
   * Emit event to all listeners
   */
  emit(event, data) {
    if (this.listeners.has(event)) {
      this.listeners.get(event).forEach(callback => callback(data));
    }
  }

  /**
   * Make gorilla jump
   */
  jump() {
    if (this.state.gorilla.state !== 'idle') return;

    this.setState({
      gorilla: {
        state: 'jumping',
        jumpStartTime: Date.now()
      }
    });

    this.emit(EVENTS.GORILLA_JUMPED, this.getState());
  }

  /**
   * Update gorilla position during jump animation
   */
  updateJump(currentTime) {
    const { jumpStartTime } = this.state.gorilla;
    if (!jumpStartTime) return;

    const elapsed = currentTime - jumpStartTime;
    const progress = Math.min(elapsed / CONFIG.GORILLA.JUMP_DURATION, 1);

    // Easing function (ease-out-quad)
    const easeProgress = 1 - Math.pow(1 - progress, 2);

    // Calculate Y position (parabolic arc)
    let newY;
    if (progress < 0.5) {
      // Going up
      newY = CONFIG.GORILLA.START_Y - (CONFIG.GORILLA.JUMP_HEIGHT * easeProgress * 2);
    } else {
      // Coming down
      newY = CONFIG.GORILLA.START_Y - (CONFIG.GORILLA.JUMP_HEIGHT * (2 - easeProgress * 2));
    }

    this.setState({
      gorilla: {
        y: newY,
        state: progress >= 1 ? 'idle' : 'jumping',
        jumpStartTime: progress >= 1 ? null : jumpStartTime
      }
    });
  }

  /**
   * Increment click counter
   */
  incrementClicks() {
    this.setState({
      ui: {
        clicks: this.state.ui.clicks + 1
      }
    });
  }

  /**
   * Toggle mute state
   */
  toggleMute() {
    const muted = !this.state.ui.muted;
    this.setState({
      ui: { muted }
    });
    this.emit(EVENTS.AUDIO_TOGGLED, { muted });
  }

  /**
   * Start game
   */
  start() {
    this.setState({
      game: { isRunning: true }
    });
  }
}

// Export singleton instance
export default new GorillaState();
