import type { ExpoWebGLRenderingContext } from 'expo-gl';

export type ModelTap = readonly [number, number];

export function pickingColor(index: number): [number, number, number] {
  const id = index + 1;
  return [(id & 255) / 255, ((id >> 8) & 255) / 255, ((id >> 16) & 255) / 255];
}

const pickRadius = 2;
const pickSize = pickRadius * 2 + 1;

export function nearestPick(pixels: Uint8Array, size: number) {
  const center = Math.floor(size / 2);
  let bestDistance = center * center + 1;
  let bestId = -1;
  let ambiguous = false;
  for (let row = 0; row < size; row++) {
    for (let column = 0; column < size; column++) {
      const offset = (row * size + column) * 4;
      const id = pixels[offset] | pixels[offset + 1] << 8 | pixels[offset + 2] << 16;
      if (!id) continue;
      const distance = (row - center) ** 2 + (column - center) ** 2;
      if (distance < bestDistance) {
        bestDistance = distance;
        bestId = id - 1;
        ambiguous = false;
      } else if (distance === bestDistance && bestId !== id - 1) {
        ambiguous = true;
      }
    }
  }
  return ambiguous ? -1 : bestId;
}

// Shift the viewport so the touched pixel lands at the center of a small non-MSAA buffer.
export function createModelPicker(gl: ExpoWebGLRenderingContext) {
  const framebuffer = gl.createFramebuffer();
  const color = gl.createTexture();
  const depth = gl.createRenderbuffer();
  const pixel = new Uint8Array(pickSize * pickSize * 4);
  if (!framebuffer || !color || !depth) {
    gl.deleteFramebuffer(framebuffer);
    gl.deleteTexture(color);
    gl.deleteRenderbuffer(depth);
    return undefined;
  }
  gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
  gl.bindTexture(gl.TEXTURE_2D, color);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, pickSize, pickSize, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, color, 0);
  gl.bindRenderbuffer(gl.RENDERBUFFER, depth);
  gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16, pickSize, pickSize);
  gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, depth);
  const ready = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  gl.bindRenderbuffer(gl.RENDERBUFFER, null);
  gl.bindTexture(gl.TEXTURE_2D, null);

  function dispose() {
    gl.deleteFramebuffer(framebuffer);
    gl.deleteTexture(color);
    gl.deleteRenderbuffer(depth);
  }
  if (!ready) { dispose(); return undefined; }
  return {
    begin([x, y]: ModelTap) {
      const width = gl.drawingBufferWidth, height = gl.drawingBufferHeight;
      gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
      gl.viewport(pickRadius - Math.min(width - 1, Math.floor(x * width)),
        pickRadius - (height - 1 - Math.min(height - 1, Math.floor(y * height))), width, height);
      gl.disable(gl.BLEND);
      gl.disable(gl.DITHER);
    },
    finish() {
      gl.readPixels(0, 0, pickSize, pickSize, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.enable(gl.DITHER);
      return nearestPick(pixel, pickSize);
    },
    dispose,
  };
}
