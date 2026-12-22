import type { ExpoWebGLRenderingContext } from 'expo-gl';

export type ModelTap = readonly [number, number];

export function pickingColor(index: number): [number, number, number] {
  const id = index + 1;
  return [(id & 255) / 255, ((id >> 8) & 255) / 255, ((id >> 16) & 255) / 255];
}

// Shift the drawing viewport so the touched pixel lands in a single-sample 1×1 buffer.
export function createModelPicker(gl: ExpoWebGLRenderingContext) {
  const framebuffer = gl.createFramebuffer();
  const color = gl.createTexture();
  const depth = gl.createRenderbuffer();
  const pixel = new Uint8Array(4);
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
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, color, 0);
  gl.bindRenderbuffer(gl.RENDERBUFFER, depth);
  gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16, 1, 1);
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
      gl.viewport(-Math.min(width - 1, Math.floor(x * width)),
        -Math.min(height - 1, Math.floor((1 - y) * height)), width, height);
      gl.disable(gl.BLEND);
      gl.disable(gl.DITHER);
    },
    finish() {
      gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.enable(gl.DITHER);
      return (pixel[0] | pixel[1] << 8 | pixel[2] << 16) - 1;
    },
    dispose,
  };
}
