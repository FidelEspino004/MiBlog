// cubes.js
// Fondo animado de cubos 3D hechos con caracteres ASCII.
// Requiere un <div id="cube-bg"></div> justo después de <body>,
// y el CSS correspondiente para posicionarlo como fondo fijo.

class AsciiCube {
  constructor(pre, size, speed) {
    this.pre = pre;
    this.width = 26;
    this.height = 16;
    this.distanceFromCam = 60;
    this.K1 = 24;
    this.A = Math.random() * 6;
    this.B = Math.random() * 6;
    this.C = 0;
    this.cubeWidth = size;
    this.speed = speed;
    this.zBuffer = new Array(this.width * this.height);
    this.buffer = new Array(this.width * this.height);
  }

  calcX(i, j, k) {
    const { A, B, C } = this;
    return (
      j * Math.sin(A) * Math.sin(B) * Math.cos(C) -
      k * Math.cos(A) * Math.sin(B) * Math.cos(C) +
      j * Math.cos(A) * Math.sin(C) +
      k * Math.sin(A) * Math.sin(C) +
      i * Math.cos(B) * Math.cos(C)
    );
  }

  calcY(i, j, k) {
    const { A, B, C } = this;
    return (
      j * Math.cos(A) * Math.cos(C) +
      k * Math.sin(A) * Math.cos(C) -
      j * Math.sin(A) * Math.sin(B) * Math.sin(C) +
      k * Math.cos(A) * Math.sin(B) * Math.sin(C) -
      i * Math.cos(B) * Math.sin(C)
    );
  }

  calcZ(i, j, k) {
    const { A, B } = this;
    return k * Math.cos(A) * Math.cos(B) - j * Math.sin(A) * Math.cos(B) + i * Math.sin(B);
  }

  plot(cx, cy, cz, ch) {
    const x = this.calcX(cx, cy, cz);
    const y = this.calcY(cx, cy, cz);
    const z = this.calcZ(cx, cy, cz) + this.distanceFromCam;
    const ooz = 1 / z;
    const xp = Math.floor(this.width / 2 + this.K1 * ooz * x * 2);
    const yp = Math.floor(this.height / 2 + this.K1 * ooz * y);
    const idx = xp + yp * this.width;
    if (idx >= 0 && idx < this.width * this.height) {
      if (ooz > this.zBuffer[idx]) {
        this.zBuffer[idx] = ooz;
        this.buffer[idx] = ch;
      }
    }
  }

  frame() {
    this.buffer.fill(' ');
    this.zBuffer.fill(0);
    const cw = this.cubeWidth;

    for (let x = -cw; x < cw; x += 0.9) {
      for (let y = -cw; y < cw; y += 0.9) {
        this.plot(x, y, -cw, '.');
        this.plot(cw, y, x, '$');
        this.plot(-cw, y, -x, '~');
        this.plot(-x, y, cw, '#');
        this.plot(x, -cw, -y, ';');
        this.plot(x, cw, y, '+');
      }
    }

    let out = '';
    for (let k = 0; k < this.width * this.height; k++) {
      out += k % this.width === 0 && k !== 0 ? '\n' : '';
      out += this.buffer[k];
    }
    this.pre.textContent = out;

    this.A += this.speed;
    this.B += this.speed * 0.7;
  }
}

// Configuración de cada cubo: posición en pantalla (%), tamaño, velocidad y opacidad.
// Podés agregar, sacar o mover cubos editando este array.
const CUBE_POSITIONS = [
  { top: '5%', left: '2%', size: 5, speed: 0.025, opacity: 0.35 },
  { top: '55%', left: '8%', size: 7, speed: 0.018, opacity: 0.5 },
  { top: '10%', left: '78%', size: 6, speed: 0.03, opacity: 0.4 },
  { top: '60%', left: '75%', size: 8, speed: 0.015, opacity: 0.55 },
  { top: '35%', left: '42%', size: 4, speed: 0.035, opacity: 0.25 },
  { top: '80%', left: '30%', size: 6, speed: 0.02, opacity: 0.4 },
  { top: '20%', left: '55%', size: 5, speed: 0.028, opacity: 0.3 },
  { top: '85%', left: '85%', size: 4, speed: 0.032, opacity: 0.45 },
];

const CUBE_COLOR = '#0f0'; // verde estilo terminal/matrix

function initCubeBackground() {
  const stage = document.getElementById('cube-bg');
  if (!stage) {
    console.warn('No se encontró el elemento #cube-bg en el HTML.');
    return;
  }

  const cubes = [];

  CUBE_POSITIONS.forEach((p) => {
    const pre = document.createElement('pre');
    pre.style.position = 'absolute';
    pre.style.top = p.top;
    pre.style.left = p.left;
    pre.style.color = CUBE_COLOR;
    pre.style.opacity = p.opacity;
    pre.style.fontFamily = 'monospace';
    pre.style.fontSize = '7px';
    pre.style.lineHeight = '7px';
    pre.style.margin = '0';
    pre.style.pointerEvents = 'none';
    pre.style.whiteSpace = 'pre';
    stage.appendChild(pre);
    cubes.push(new AsciiCube(pre, p.size, p.speed));
  });

  function loop() {
    cubes.forEach((c) => c.frame());
    requestAnimationFrame(loop);
  }
  loop();
}

document.addEventListener('DOMContentLoaded', initCubeBackground);