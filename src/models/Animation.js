/**
 * Animation - Canvas Rendering
 * Handles all canvas drawing operations
 */

import { CONFIG } from './Config.js';

class Animation {
  constructor() {
    this.canvas = null;
    this.ctx = null;
    this.animationId = null;
  }

  /**
   * Initialize canvas and context
   */
  init(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');

    // Set canvas dimensions
    this.canvas.width = CONFIG.CANVAS.WIDTH;
    this.canvas.height = CONFIG.CANVAS.HEIGHT;

    // Enable high-DPI rendering
    if (CONFIG.CANVAS.SCALE > 1) {
      this.canvas.style.width = `${CONFIG.CANVAS.WIDTH}px`;
      this.canvas.style.height = `${CONFIG.CANVAS.HEIGHT}px`;
      this.canvas.width = CONFIG.CANVAS.WIDTH * CONFIG.CANVAS.SCALE;
      this.canvas.height = CONFIG.CANVAS.HEIGHT * CONFIG.CANVAS.SCALE;
      this.ctx.scale(CONFIG.CANVAS.SCALE, CONFIG.CANVAS.SCALE);
    }

    return this;
  }

  /**
   * Clear canvas
   */
  clear() {
    this.ctx.clearRect(0, 0, CONFIG.CANVAS.WIDTH, CONFIG.CANVAS.HEIGHT);
  }

  /**
   * Draw background (jungle scene)
   */
  drawBackground() {
    // Sky gradient
    const skyGradient = this.ctx.createLinearGradient(0, 0, 0, CONFIG.CANVAS.HEIGHT);
    skyGradient.addColorStop(0, '#87CEEB');
    skyGradient.addColorStop(1, '#B0E0E6');
    this.ctx.fillStyle = skyGradient;
    this.ctx.fillRect(0, 0, CONFIG.CANVAS.WIDTH, CONFIG.CANVAS.HEIGHT);

    // Ground
    this.ctx.fillStyle = CONFIG.THEME.SECONDARY_COLOR;
    this.ctx.fillRect(0, CONFIG.CANVAS.HEIGHT - 100, CONFIG.CANVAS.WIDTH, 100);

    // Trees (simple shapes)
    this.drawTree(150, CONFIG.CANVAS.HEIGHT - 100, 40, 150);
    this.drawTree(650, CONFIG.CANVAS.HEIGHT - 100, 35, 130);
    this.drawTree(300, CONFIG.CANVAS.HEIGHT - 100, 30, 120);
  }

  /**
   * Draw a simple tree
   */
  drawTree(x, y, width, height) {
    // Trunk
    this.ctx.fillStyle = CONFIG.THEME.TREE_COLOR;
    this.ctx.fillRect(x - width / 4, y - height, width / 2, height);

    // Foliage (3 circles)
    this.ctx.fillStyle = CONFIG.THEME.SECONDARY_COLOR;
    this.ctx.beginPath();
    this.ctx.arc(x, y - height + 20, width, 0, Math.PI * 2);
    this.ctx.fill();

    this.ctx.beginPath();
    this.ctx.arc(x - width / 2, y - height + 40, width * 0.8, 0, Math.PI * 2);
    this.ctx.fill();

    this.ctx.beginPath();
    this.ctx.arc(x + width / 2, y - height + 40, width * 0.8, 0, Math.PI * 2);
    this.ctx.fill();
  }

  /**
   * Draw gorilla (simplified representation)
   */
  drawGorilla(x, y, state) {
    const size = CONFIG.GORILLA.SIZE;

    // Shadow
    this.ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
    this.ctx.beginPath();
    this.ctx.ellipse(x, CONFIG.CANVAS.HEIGHT - 95, size * 0.4, size * 0.15, 0, 0, Math.PI * 2);
    this.ctx.fill();

    // Body (large circle)
    this.ctx.fillStyle = CONFIG.THEME.GORILLA_COLOR;
    this.ctx.beginPath();
    this.ctx.arc(x, y, size / 2, 0, Math.PI * 2);
    this.ctx.fill();

    // Head (smaller circle on top)
    this.ctx.beginPath();
    this.ctx.arc(x, y - size / 3, size / 3, 0, Math.PI * 2);
    this.ctx.fill();

    // Eyes
    this.ctx.fillStyle = '#FFFFFF';
    this.ctx.beginPath();
    this.ctx.arc(x - 10, y - size / 3 - 5, 8, 0, Math.PI * 2);
    this.ctx.arc(x + 10, y - size / 3 - 5, 8, 0, Math.PI * 2);
    this.ctx.fill();

    // Pupils
    this.ctx.fillStyle = '#000000';
    this.ctx.beginPath();
    this.ctx.arc(x - 10, y - size / 3 - 5, 4, 0, Math.PI * 2);
    this.ctx.arc(x + 10, y - size / 3 - 5, 4, 0, Math.PI * 2);
    this.ctx.fill();

    // Mouth (smile)
    if (state === 'celebrating' || state === 'jumping') {
      this.ctx.strokeStyle = '#000000';
      this.ctx.lineWidth = 2;
      this.ctx.beginPath();
      this.ctx.arc(x, y - size / 3 + 5, 12, 0, Math.PI, false);
      this.ctx.stroke();
    }

    // Arms (simple lines)
    this.ctx.strokeStyle = CONFIG.THEME.GORILLA_COLOR;
    this.ctx.lineWidth = 15;
    this.ctx.lineCap = 'round';

    // Left arm
    this.ctx.beginPath();
    const leftArmAngle = state === 'jumping' ? -Math.PI / 4 : -Math.PI / 6;
    this.ctx.moveTo(x - size / 3, y);
    this.ctx.lineTo(x - size / 2 - 20, y + Math.sin(leftArmAngle) * 30);
    this.ctx.stroke();

    // Right arm
    this.ctx.beginPath();
    const rightArmAngle = state === 'jumping' ? -Math.PI / 4 : -Math.PI / 6;
    this.ctx.moveTo(x + size / 3, y);
    this.ctx.lineTo(x + size / 2 + 20, y + Math.sin(rightArmAngle) * 30);
    this.ctx.stroke();

    // If celebrating, add sparkles
    if (state === 'celebrating') {
      this.drawSparkles(x, y - size / 2);
    }
  }

  /**
   * Draw celebration sparkles
   */
  drawSparkles(x, y) {
    this.ctx.fillStyle = CONFIG.THEME.ACCENT_COLOR;
    const sparkles = 5;
    for (let i = 0; i < sparkles; i++) {
      const angle = (Math.PI * 2 * i) / sparkles + Date.now() / 500;
      const distance = 80;
      const sparkleX = x + Math.cos(angle) * distance;
      const sparkleY = y + Math.sin(angle) * distance;

      this.ctx.beginPath();
      this.ctx.arc(sparkleX, sparkleY, 4, 0, Math.PI * 2);
      this.ctx.fill();
    }
  }

  /**
   * Render full frame
   */
  render(state) {
    this.clear();
    this.drawBackground();
    this.drawGorilla(
      state.gorilla.x,
      state.gorilla.y,
      state.gorilla.state
    );
  }

  /**
   * Check if point is inside gorilla
   */
  isPointInGorilla(x, y, gorillaState) {
    const dx = x - gorillaState.x;
    const dy = y - gorillaState.y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    return distance <= CONFIG.GORILLA.SIZE / 2;
  }
}

export default new Animation();
