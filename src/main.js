/**
 * Main Entry Point
 * Initializes and starts the gorilla-themed application
 */

import './styles/theme.css';
import './styles/main.css';
import './styles/animations.css';

import GameController from './controllers/GameController.js';
import UIController from './controllers/UIController.js';

/**
 * Initialize the application
 */
async function init() {
  try {
    console.log('🦍 Gorilla Adventure - Starting...');

    // Get canvas element
    const canvas = document.getElementById('gorilla-canvas');
    if (!canvas) {
      throw new Error('Canvas element not found');
    }

    // Initialize UI controller
    UIController.init();

    // Initialize game controller
    await GameController.init(canvas);

    // Start game loop
    GameController.start();

    console.log('✅ Gorilla Adventure - Ready!');
  } catch (error) {
    console.error('Failed to initialize application:', error);
    alert('Sorry, something went wrong! Please refresh the page.');
  }
}

// Wait for DOM to be ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

// Handle page visibility (pause when hidden)
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    console.log('Page hidden - game continues in background');
  } else {
    console.log('Page visible');
  }
});
