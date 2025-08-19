// Simple Firecracker/Fireworks Animation for RCB Home Page
// Appends a canvas and animates fireworks endlessly

(function() {
  const canvas = document.createElement('canvas');
  canvas.id = 'fireworks-canvas';
  canvas.style.position = 'fixed';
  canvas.style.top = '0';
  canvas.style.left = '0';
  canvas.style.width = '100vw';
  canvas.style.height = '100vh';
  canvas.style.pointerEvents = 'none';
  canvas.style.zIndex = '2';
  document.body.appendChild(canvas);

  let W = window.innerWidth, H = window.innerHeight;
  canvas.width = W; canvas.height = H;
  window.addEventListener('resize', () => {
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = W; canvas.height = H;
  });
  const ctx = canvas.getContext('2d');

  function randomColor() {
    // RCB palette
    const colors = ['#da2128', '#d4af37', '#fff', '#ff9c00', '#f7e017'];
    return colors[Math.floor(Math.random() * colors.length)];
  }

  function Firework() {
    this.x = Math.random() * W * 0.8 + W * 0.1;
    this.y = H * (0.3 + Math.random() * 0.4);
    this.radius = 1 + Math.random() * 2;
    this.color = randomColor();
    this.particles = [];
    for(let i=0; i<32; i++) {
      const angle = (Math.PI * 2 * i) / 32;
      const speed = 2 + Math.random() * 2;
      this.particles.push({
        x: this.x,
        y: this.y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        color: this.color
      });
    }
  }

  Firework.prototype.update = function() {
    this.particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.98;
      p.vy *= 0.98;
      p.vy += 0.03; // gravity
      p.alpha -= 0.012;
    });
  };

  Firework.prototype.draw = function(ctx) {
    this.particles.forEach(p => {
      if(p.alpha > 0) {
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.restore();
      }
    });
  };

  let fireworks = [];
  function animate() {
    ctx.clearRect(0, 0, W, H);
    if(Math.random() < 0.04) {
      fireworks.push(new Firework());
    }
    fireworks.forEach(fw => fw.update());
    fireworks.forEach(fw => fw.draw(ctx));
    fireworks = fireworks.filter(fw => fw.particles.some(p => p.alpha > 0));
    requestAnimationFrame(animate);
  }
  animate();
})();
