/**
 * Configuration Object
 * Central configuration for the gorilla-themed application
 */

export const CONFIG = {
  CANVAS: {
    WIDTH: 800,
    HEIGHT: 600,
    SCALE: (typeof window !== 'undefined' ? window.devicePixelRatio : 1) || 1  // HiDPI support
  },

  GORILLA: {
    START_X: 400,
    START_Y: 300,
    SIZE: 120,  // Gorilla circle size
    JUMP_HEIGHT: 80,
    JUMP_DURATION: 600,  // ms
    CELEBRATION_DURATION: 1000  // ms
  },

  THEME: {
    PRIMARY_COLOR: '#8B4513',      // Saddle brown
    SECONDARY_COLOR: '#556B2F',    // Dark olive green
    ACCENT_COLOR: '#FFD700',       // Gold (banana yellow)
    BACKGROUND: '#87CEEB',         // Sky blue
    GORILLA_COLOR: '#2C1810',      // Dark brown for gorilla
    TREE_COLOR: '#654321'          // Brown for trees
  },

  AUDIO: {
    DEFAULT_VOLUME: 0.7,
    SOUNDS: {
      ROAR: '/assets/sounds/gorilla-roar.mp3',
      CLICK: '/assets/sounds/click.mp3'
    }
  },

  ANIMATION: {
    FPS: 60,
    FRAME_TIME: 1000 / 60  // ~16.67ms per frame
  }
};

/**
 * Event Types (Custom Events)
 */
export const EVENTS = {
  STATE_CHANGED: 'state:changed',
  GORILLA_MOVED: 'gorilla:moved',
  GORILLA_JUMPED: 'gorilla:jumped',
  GORILLA_CLICKED: 'gorilla:clicked',
  AUDIO_TOGGLED: 'audio:toggled'
};
