export type Direction = 'up' | 'down' | 'left' | 'right';

export interface Vector2D {
  x: number;
  y: number;
}

export interface PlayerWorldState {
  pos: Vector2D;
  vel: Vector2D;
  dir: Direction;
  isMoving: boolean;
  animFrame: number;
}

export interface MapObject {
  id: string;
  type: 'terminal' | 'gateway' | 'cache' | 'sentinel' | 'wall';
  pos: Vector2D;
  size: Vector2D;
  levelId?: number;
  label?: string;
  isCollected?: boolean;
}

export interface PatrolSentinel {
  id: string;
  pos: Vector2D;
  startPos: Vector2D;
  endPos: Vector2D;
  speed: number;
  direction: 1 | -1;
  levelId: number;
}
