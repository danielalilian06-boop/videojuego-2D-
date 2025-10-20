const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const counterDisplay = document.getElementById("counter");
const music = document.getElementById("bgMusic");
music.volume = 0.4;

let score = 0;

// --- Cargar imágenes ---
const sprites = [
  "assets/img/bruja.webp",
  "assets/img/fantasma1.png",
  "assets/img/murcielago1.webp"
].map(src => {
  const img = new Image();
  img.src = src;
  return img;
});

// --- Clase Elemento ---
class Elemento {
  constructor(img, x, y, speed) {
    this.img = img;
    this.x = x;
    this.y = y;
    this.size = 60 + Math.random() * 30;
    this.speed = speed;
  }

  draw() {
    ctx.drawImage(this.img, this.x, this.y, this.size, this.size);
  }

  update() {
    this.y += this.speed; // 👇 Movimiento hacia abajo

    // Si sale del canvas, reaparece arriba con nueva posición X y velocidad aleatoria
    if (this.y > canvas.height + this.size) {
      this.y = -this.size;
      this.x = Math.random() * (canvas.width - this.size);
      this.speed = 1 + Math.random() * 3;
    }
  }

  isClicked(mx, my) {
    return mx > this.x && mx < this.x + this.size &&
           my > this.y && my < this.y + this.size;
  }
}

// --- Crear elementos iniciales ---
const elementos = [];
for (let i = 0; i < 10; i++) {
  const img = sprites[Math.floor(Math.random() * sprites.length)];
  const x = Math.random() * (canvas.width - 80);
  const y = Math.random() * (canvas.height - 80);
  const speed = 1 + Math.random() * 3;
  elementos.push(new Elemento(img, x, y, speed));
}

// --- Evento de clic ---
canvas.addEventListener("click", e => {
  const rect = canvas.getBoundingClientRect();
  const mx = e.clientX - rect.left;
  const my = e.clientY - rect.top;

  for (let i = elementos.length - 1; i >= 0; i--) {
    if (elementos[i].isClicked(mx, my)) {
      elementos.splice(i, 1);
      score++;
      counterDisplay.textContent = score;

      // Reaparece otro enemigo desde arriba
      const img = sprites[Math.floor(Math.random() * sprites.length)];
      const x = Math.random() * (canvas.width - 80);
      const y = -60; // Aparece arriba
      const speed = 1 + Math.random() * 3;
      elementos.push(new Elemento(img, x, y, speed));
      break;
    }
  }
});

// --- Animación principal ---
function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  elementos.forEach(el => {
    el.update();
    el.draw();
  });
  requestAnimationFrame(animate);
}

animate();
