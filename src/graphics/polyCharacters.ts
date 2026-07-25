// 128-Bit Poly Character Vector Rendering Library for SYNAPSE RPG

import type { Direction } from '../types/world';

export function drawPolyOmega(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  dir: Direction = 'down',
  animFrame: number = 0,
  scale: number = 1.0
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const bob = Math.sin(animFrame * 0.15) * 3;

  // Shadow
  ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
  ctx.beginPath();
  ctx.ellipse(0, 18, 14, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  // Floating Thruster Pods (Left & Right)
  ctx.fillStyle = '#1e293b';
  ctx.strokeStyle = '#00f0ff';
  ctx.lineWidth = 1.5;

  // Left Pod
  ctx.beginPath();
  ctx.moveTo(-20, bob - 2);
  ctx.lineTo(-14, bob - 10);
  ctx.lineTo(-12, bob + 4);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Right Pod
  ctx.beginPath();
  ctx.moveTo(20, bob - 2);
  ctx.lineTo(14, bob - 10);
  ctx.lineTo(12, bob + 4);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Thruster Glow Trail
  ctx.fillStyle = '#00f0ff';
  ctx.shadowColor = '#00f0ff';
  ctx.shadowBlur = 10;
  ctx.beginPath();
  ctx.arc(-16, bob + 8, 3 + Math.random() * 2, 0, Math.PI * 2);
  ctx.arc(16, bob + 8, 3 + Math.random() * 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;

  // Main Poly Body Chassis (Octagonal Robot Core)
  ctx.fillStyle = '#090d16';
  ctx.strokeStyle = '#00f0ff';
  ctx.lineWidth = 2;

  ctx.beginPath();
  ctx.moveTo(0, bob - 22);      // Top head
  ctx.lineTo(14, bob - 14);     // Upper right
  ctx.lineTo(16, bob + 2);      // Mid right
  ctx.lineTo(10, bob + 14);     // Lower right
  ctx.lineTo(0, bob + 18);      // Bottom
  ctx.lineTo(-10, bob + 14);    // Lower left
  ctx.lineTo(-16, bob + 2);     // Mid left
  ctx.lineTo(-14, bob - 14);    // Upper left
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // 128-Bit Poly Facet Highlights
  ctx.fillStyle = '#00f0ff22';
  ctx.beginPath();
  ctx.moveTo(0, bob - 22);
  ctx.lineTo(14, bob - 14);
  ctx.lineTo(0, bob);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#7000ff22';
  ctx.beginPath();
  ctx.moveTo(0, bob - 22);
  ctx.lineTo(-14, bob - 14);
  ctx.lineTo(0, bob);
  ctx.closePath();
  ctx.fill();

  // Visor Eye (Direction Aware)
  ctx.fillStyle = '#00f0ff';
  ctx.shadowColor = '#00f0ff';
  ctx.shadowBlur = 12;

  let eyeX = 0;
  let eyeY = bob - 10;

  if (dir === 'left') eyeX = -5;
  if (dir === 'right') eyeX = 5;
  if (dir === 'up') eyeY = bob - 14;
  if (dir === 'down') eyeY = bob - 8;

  ctx.beginPath();
  ctx.ellipse(eyeX, eyeY, 7, 3, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;

  // Inner Core Synapse Pulse
  ctx.fillStyle = '#00ff66';
  ctx.beginPath();
  ctx.arc(0, bob + 4, 3, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

export function drawPolySentinel(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  animFrame: number = 0,
  scale: number = 1.0
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const rot = animFrame * 0.05;

  // Shadow
  ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
  ctx.beginPath();
  ctx.ellipse(0, 18, 12, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Outer Rotating Octahedron Diamond
  ctx.save();
  ctx.rotate(rot);

  ctx.fillStyle = '#0f172a';
  ctx.strokeStyle = '#ff0055';
  ctx.lineWidth = 2;
  ctx.shadowColor = '#ff0055';
  ctx.shadowBlur = 8;

  ctx.beginPath();
  ctx.moveTo(0, -18);
  ctx.lineTo(14, 0);
  ctx.lineTo(0, 18);
  ctx.lineTo(-14, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.restore();

  // Glowing Core Eye
  ctx.fillStyle = '#ff0055';
  ctx.shadowColor = '#ff0055';
  ctx.shadowBlur = 14;
  ctx.beginPath();
  ctx.arc(0, 0, 5, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

export function drawPolyDrone(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  animFrame: number = 0,
  scale: number = 1.0
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const hover = Math.sin(animFrame * 0.2) * 4;

  ctx.fillStyle = '#0f172a';
  ctx.strokeStyle = '#ffaa00';
  ctx.lineWidth = 1.5;

  // Poly wings
  ctx.beginPath();
  ctx.moveTo(-16, hover);
  ctx.lineTo(-6, hover - 8);
  ctx.lineTo(0, hover);
  ctx.lineTo(6, hover - 8);
  ctx.lineTo(16, hover);
  ctx.lineTo(0, hover + 10);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Eye
  ctx.fillStyle = '#ffaa00';
  ctx.shadowColor = '#ffaa00';
  ctx.shadowBlur = 8;
  ctx.beginPath();
  ctx.arc(0, hover, 3, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

export function drawPolyArchon(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  actId: number = 1,
  animFrame: number = 0,
  scale: number = 1.0
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const float = Math.sin(animFrame * 0.1) * 5;
  const colors = ['#00f0ff', '#7000ff', '#00ff66', '#ffaa00', '#ff0055', '#ffffff'];
  const themeColor = colors[(actId - 1) % colors.length];

  // Large Floating Poly Guardian Body
  ctx.fillStyle = '#090d16';
  ctx.strokeStyle = themeColor;
  ctx.lineWidth = 3;
  ctx.shadowColor = themeColor;
  ctx.shadowBlur = 15;

  ctx.beginPath();
  ctx.moveTo(0, float - 32);
  ctx.lineTo(24, float - 12);
  ctx.lineTo(28, float + 16);
  ctx.lineTo(0, float + 32);
  ctx.lineTo(-28, float + 16);
  ctx.lineTo(-24, float - 12);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Inner Rotating Power Ring
  ctx.save();
  ctx.rotate(-animFrame * 0.04);
  ctx.strokeStyle = themeColor;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(-14, float - 14, 28, 28);
  ctx.restore();

  // Core Eye
  ctx.fillStyle = themeColor;
  ctx.shadowBlur = 20;
  ctx.beginPath();
  ctx.arc(0, float, 8, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}
