/**
 * UIController - UI Updates
 * Manages DOM interactions and UI state
 */

import GorillaState from '../models/GorillaState.js';
import AudioController from './AudioController.js';
import { EVENTS } from '../models/Config.js';

class UIController {
  constructor() {
    this.muteButton = null;
    this.muteIcon = null;
  }

  /**
   * Initialize UI controller
   */
  init() {
    // Get UI elements
    this.muteButton = document.getElementById('mute-button');
    this.muteIcon = document.getElementById('mute-icon');

    // Set up event listeners
    if (this.muteButton) {
      this.muteButton.addEventListener('click', () => this.handleMuteToggle());
    }

    // Subscribe to state changes
    GorillaState.on(EVENTS.AUDIO_TOGGLED, (data) => {
      this.updateMuteButton(data.muted);
    });

    console.log('UIController initialized');
  }

  /**
   * Handle mute button toggle
   */
  handleMuteToggle() {
    GorillaState.toggleMute();
    const state = GorillaState.getState();
    AudioController.setMuted(state.ui.muted);
  }

  /**
   * Update mute button icon
   */
  updateMuteButton(muted) {
    if (this.muteIcon) {
      this.muteIcon.textContent = muted ? '🔇' : '🔊';
    }
  }

  /**
   * Show a message to the user
   */
  showMessage(message, type = 'info') {
    console.log(`[${type.toUpperCase()}] ${message}`);
    // Could extend this to show toast notifications
  }
}

export default new UIController();
