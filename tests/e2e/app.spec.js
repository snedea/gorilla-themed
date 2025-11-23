/**
 * End-to-End Tests for Gorilla Adventure
 */

import { test, expect } from '@playwright/test';

test.describe('Gorilla Adventure', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:3000');
  });

  test('should load the page successfully', async ({ page }) => {
    await expect(page).toHaveTitle(/Gorilla Adventure/);
    await expect(page.locator('h1')).toContainText('Gorilla Adventure');
  });

  test('should display canvas element', async ({ page }) => {
    const canvas = page.locator('#gorilla-canvas');
    await expect(canvas).toBeVisible();
  });

  test('should display mute button', async ({ page }) => {
    const muteButton = page.locator('#mute-button');
    await expect(muteButton).toBeVisible();
  });

  test('should toggle mute button icon on click', async ({ page }) => {
    const muteButton = page.locator('#mute-button');
    const muteIcon = page.locator('#mute-icon');

    // Initial state should be unmuted (🔊)
    await expect(muteIcon).toHaveText('🔊');

    // Click to mute
    await muteButton.click();
    await expect(muteIcon).toHaveText('🔇');

    // Click to unmute
    await muteButton.click();
    await expect(muteIcon).toHaveText('🔊');
  });

  test('should display instructions', async ({ page }) => {
    const instructions = page.locator('.instructions');
    await expect(instructions).toBeVisible();
    await expect(instructions).toContainText('Click on the gorilla');
  });

  test('canvas should be clickable', async ({ page }) => {
    const canvas = page.locator('#gorilla-canvas');

    // Click in the center of the canvas (where gorilla should be)
    await canvas.click({ position: { x: 400, y: 300 } });

    // No errors should occur (page should still be functional)
    await expect(page.locator('h1')).toBeVisible();
  });

  test('should be responsive on mobile viewport', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });

    // Page should still be visible and functional
    await expect(page.locator('#gorilla-canvas')).toBeVisible();
    await expect(page.locator('#mute-button')).toBeVisible();
  });

  test('should have no console errors', async ({ page }) => {
    const errors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });

    await page.waitForTimeout(2000); // Wait for animations

    // Filter out expected audio errors (placeholder files)
    const unexpectedErrors = errors.filter(
      err => !err.includes('Failed to load audio')
    );

    expect(unexpectedErrors).toHaveLength(0);
  });
});
