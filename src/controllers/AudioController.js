/**
 * AudioController - Audio Management
 * Handles sound effects and music
 */

import { CONFIG } from '../models/Config.js';

class AudioController {
  constructor() {
    this.sounds = new Map();
    this.muted = false;
    this.initialized = false;
  }

  /**
   * Initialize audio context and preload sounds
   */
  async init() {
    if (this.initialized) return;

    // Create Audio elements for sounds
    this.sounds.set('roar', this.createAudio('/assets/sounds/gorilla-roar.mp3'));
    this.sounds.set('click', this.createAudio('/assets/sounds/click.mp3'));

    this.initialized = true;
    console.log('AudioController initialized');
  }

  /**
   * Create an audio element
   */
  createAudio(src) {
    const audio = new Audio();
    audio.src = src;
    audio.volume = CONFIG.AUDIO.DEFAULT_VOLUME;
    audio.preload = 'auto';

    // Handle load errors gracefully
    audio.addEventListener('error', () => {
      console.warn(`Failed to load audio: ${src}`);
    });

    return audio;
  }

  /**
   * Play a sound effect
   */
  play(soundName) {
    if (this.muted) return;

    const sound = this.sounds.get(soundName);
    if (!sound) {
      console.warn(`Sound not found: ${soundName}`);
      return;
    }

    // Reset and play
    sound.currentTime = 0;
    sound.play().catch(err => {
      console.warn(`Failed to play sound: ${soundName}`, err);
    });
  }

  /**
   * Toggle mute state
   */
  toggleMute() {
    this.muted = !this.muted;
    return this.muted;
  }

  /**
   * Set mute state
   */
  setMuted(muted) {
    this.muted = muted;
  }

  /**
   * Set volume for all sounds
   */
  setVolume(volume) {
    this.sounds.forEach(sound => {
      sound.volume = Math.max(0, Math.min(1, volume));
    });
  }
}

export default new AudioController();
