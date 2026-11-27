import Phaser from 'phaser'

export const EVENTS = {
  TRIGGER_SCENARIO: 'TRIGGER_SCENARIO',
  LEAVE_SCENARIO: 'LEAVE_SCENARIO',
  RESUME_MOVEMENT: 'RESUME_MOVEMENT',
  RESUME_CITY: 'RESUME_CITY',
  PAUSE_CITY: 'PAUSE_CITY',
  EXIT_TO_MENU: 'EXIT_TO_MENU',
  SCENE_READY: 'SCENE_READY',
  START_ROUND: 'START_ROUND',
  PLAYER_POSITION: 'PLAYER_POSITION',
}

/**
 * Shared Phaser EventEmitter bridging Phaser scenes and React UI components.
 */
export const EventBus = new Phaser.Events.EventEmitter()

export default EventBus
