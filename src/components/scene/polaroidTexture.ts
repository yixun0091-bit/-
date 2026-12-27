import * as THREE from 'three';

/**
 * Generates a high-DPI Polaroid cream paper front texture with subtle paper grain,
 * index metadata, and the editable caption rendered crisp at the bottom chin.
 */
export function createPolaroidPaperTexture(
  filename: string,
  caption: string,
  subtitle: string
): THREE.CanvasTexture {
  const width = 512;
  const height = 640;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;

  // Warm archival cream cardstock background
  const grad = ctx.createLinearGradient(0, 0, width, height);
  grad.addColorStop(0, '#faf6ee');
  grad.addColorStop(0.5, '#f4eee2');
  grad.addColorStop(1, '#ebe2d1');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // Subtle fiber specks for tactile Polaroid paper feel
  ctx.fillStyle = 'rgba(130, 112, 84, 0.045)';
  for (let i = 0; i < 600; i++) {
    const x = (i * 97.3) % width;
    const y = (i * 173.1) % height;
    ctx.fillRect(x, y, 2, 1.5);
  }

  // Faint inner photo bevel recess shadow
  ctx.strokeStyle = 'rgba(40, 32, 22, 0.14)';
  ctx.lineWidth = 3;
  ctx.strokeRect(30, 34, width - 60, width - 60);

  // Quiet top edge index mark
  ctx.fillStyle = 'rgba(92, 78, 58, 0.42)';
  ctx.font = '500 15px "DM Sans", "Noto Sans SC", sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText(filename.replace(/\.[^.]+$/, ''), width - 32, 24);

  // Caption line inside Polaroid bottom chin
  const cleanCaption = caption.trim() || '点击编辑这段回忆';
  ctx.fillStyle = '#2a2218';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  // Fit caption cleanly within frame width
  let fontSize = 31;
  ctx.font = `600 ${fontSize}px "Noto Serif SC", "Cormorant Garamond", Georgia, serif`;
  while (ctx.measureText(cleanCaption).width > width - 68 && fontSize > 19) {
    fontSize -= 2;
    ctx.font = `600 ${fontSize}px "Noto Serif SC", "Cormorant Garamond", Georgia, serif`;
  }
  ctx.fillText(cleanCaption, width / 2, 540);

  // Subtle subtitle below caption
  if (subtitle.trim()) {
    ctx.fillStyle = 'rgba(98, 82, 58, 0.65)';
    ctx.font = '500 18px "DM Sans", "Noto Sans SC", sans-serif';
    ctx.fillText(subtitle.trim(), width / 2, 586);
  }

  // Thin bottom gold foil hairline accent
  ctx.fillStyle = 'rgba(186, 148, 72, 0.45)';
  ctx.fillRect(width / 2 - 36, 611, 72, 2);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates a radial glowing contact-floor reflection texture for underneath the tree.
 */
export function createFloorGlowTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  const cx = size / 2;
  const cy = size / 2;
  const grad = ctx.createRadialGradient(cx, cy, 12, cx, cy, cx);
  grad.addColorStop(0.0, 'rgba(240, 206, 130, 0.42)');
  grad.addColorStop(0.24, 'rgba(32, 138, 96, 0.28)');
  grad.addColorStop(0.55, 'rgba(8, 48, 34, 0.14)');
  grad.addColorStop(1.0, 'rgba(1, 19, 14, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Delicate concentric compass ring
  ctx.strokeStyle = 'rgba(232, 207, 155, 0.20)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, 155, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(232, 207, 155, 0.10)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(cx, cy, 205, 0, Math.PI * 2);
  ctx.stroke();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}
