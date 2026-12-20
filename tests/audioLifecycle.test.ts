import { test } from 'node:test';
import assert from 'node:assert/strict';

/**
 * Unit test audio lifecycle: autoplay gesture, ducking, suspend/resume.
 * Catatan: AudioContext butuh browser/jsdom, jadi test ini hanya cek struktur kode,
 * bukan eksekusi audio asli. Verifikasi penuh lewat ?selftest=1 di browser.
 */

test('AudioCore exports ensure() for gesture-triggered resume', async () => {
  const mod = await import('../src/audio/core.ts');
  assert.ok(typeof mod.AudioCore === 'function', 'AudioCore should be exported');
  const core = new mod.AudioCore();
  assert.ok(typeof core.ensure === 'function', 'ensure() should exist for autoplay');
});

test('AudioCore has ducking API', async () => {
  const mod = await import('../src/audio/core.ts');
  const core = new mod.AudioCore();
  assert.ok(typeof core.setDucking === 'function', 'setDucking() should exist');
});

test('sfx facade exports unlockFromGesture for main.ts gesture entry', async () => {
  const mod = await import('../src/audio/index.ts');
  assert.ok(typeof mod.sfx.unlockFromGesture === 'function', 'sfx.unlockFromGesture() should be callable from gesture');
});

test('sfx has BGM lifecycle methods', async () => {
  const mod = await import('../src/audio/index.ts');
  assert.ok(typeof mod.sfx.startBgm === 'function', 'startBgm should exist');
  assert.ok(typeof mod.sfx.setGamePaused === 'function', 'setGamePaused should exist');
  assert.ok(typeof mod.sfx.pauseForBackground === 'function', 'pauseForBackground should exist');
});

test('sfx has ambience update API', async () => {
  const mod = await import('../src/audio/index.ts');
  assert.ok(typeof mod.sfx.updateAmbience === 'function', 'updateAmbience should exist for frame tick');
  assert.ok(typeof mod.sfx.updateTrafficAudio === 'function', 'updateTrafficAudio should exist');
});

test('sfx has SFX methods: playAlert, playCash, playKnock with jitter', async () => {
  const mod = await import('../src/audio/index.ts');
  assert.ok(typeof mod.sfx.playAlert === 'function', 'playAlert should exist');
  assert.ok(typeof mod.sfx.playCash === 'function', 'playCash should exist');
  assert.ok(typeof mod.sfx.playKnock === 'function', 'playKnock should exist');
});
