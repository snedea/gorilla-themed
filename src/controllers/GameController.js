/**
 * GameController - Main Game Loop
 * Orchestrates game logic and coordinates all systems
 */

import GorillaState from '../models/GorillaState.js';
import Animation from '../models/Animation.js';
import AudioController from './AudioController.js';
import { CONFIG, EVENTS } from '../models/Config.js';

class GameController {
  constructor() {
    this.lastFrameTime = 0;
    this.animationFrameId = null;
  }

  /**
   * Initialize game controller
   */
  async init(canvas) {
    // Initialize animation
    Animation.init(canvas);

    // Initialize audio
    await AudioController.init();

    // Set up click handler
    canvas.addEventListener('click', (e) => this.handleCanvasClick(e));

    // Subscribe to gorilla jumped event
    GorillaState.on(EVENTS.GORILLA_JUMPED, () => {
      AudioController.play('roar');
    });

    console.log('GameController initialized');
  }

  /**
   * Handle canvas click
   */
  handleCanvasClick(event) {
    const rect = event.target.getBoundingClientRect();
    const scaleX = CONFIG.CANVAS.WIDTH / rect.width;
    const scaleY = CONFIG.CANVAS.HEIGHT / rect.height;

    const clickX = (event.clientX - rect.left) * scaleX;
    const clickY = (event.clientY - rect.top) * scaleY;

    const state = GorillaState.getState();

    // Check if click is on gorilla
    if (Animation.isPointInGorilla(clickX, clickY, state.gorilla)) {
      GorillaState.jump();
      GorillaState.incrementClicks();
      AudioController.play('click');
    }
  }

  /**
   * Start game loop
   */
  start() {
    GorillaState.start();
    this.lastFrameTime = performance.now();
    this.loop();
  }

  /**
   * Main game loop
   */
  loop(currentTime = performance.now()) {
    const deltaTime = currentTime - this.lastFrameTime;

    // Update game state
    this.update(currentTime, deltaTime);

    // Render frame
    const state = GorillaState.getState();
    Animation.render(state);

    // Continue loop
    this.lastFrameTime = currentTime;
    this.animationFrameId = requestAnimationFrame((t) => this.loop(t));
  }

  /**
   * Update game state
   */
  update(currentTime, deltaTime) {
    const state = GorillaState.getState();

    // Update jump animation
    if (state.gorilla.state === 'jumping') {
      GorillaState.updateJump(currentTime);
    }
  }

  /**
   * Stop game loop
   */
  stop() {
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = null;
    }
  }
}

export default new GameController();
