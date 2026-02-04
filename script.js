/**
 * TẾT SUM VẦY 2026 - MASTERPIECE LOGIC
 * Features: GSAP Animations, Countdown, Paper Physics, Interactive Luck
 */

// 1. Initialize Libraries
AOS.init({
    duration: 1200,
    once: false,
});

Fancybox.bind("[data-fancybox]", {});

document.addEventListener("DOMContentLoaded", () => {

    // --- 2. COUNTDOWN LOGIC ---
    const tetDate = new Date("Jan 29, 2026 00:00:00").getTime();

    const updateTimer = () => {
        const now = new Date().getTime();
        const diff = tetDate - now;

        const d = Math.floor(diff / (1000 * 60 * 60 * 24));
        const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((diff % (1000 * 60)) / 1000);

        document.getElementById("days").innerText = d.toString().padStart(2, '0');
        document.getElementById("hours").innerText = h.toString().padStart(2, '0');
        document.getElementById("minutes").innerText = m.toString().padStart(2, '0');
        document.getElementById("seconds").innerText = s.toString().padStart(2, '0');
    };

    setInterval(updateTimer, 1000);
    updateTimer();

    // --- 3. CANVAS BLOSSOM EFFECT ---
    const canvas = document.getElementById('bg-canvas');
    const ctx = canvas.getContext('2d');
    let petals = [];

    const resize = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resize);
    resize();

    class Petal {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height - canvas.height;
            this.size = Math.random() * 8 + 4;
            this.speed = Math.random() * 1.5 + 0.5;
            this.angle = Math.random() * 360;
            this.spin = Math.random() * 2 - 1;
            this.color = Math.random() > 0.5 ? '#ffb7c5' : '#ffd700'; // Peach or Ochna
        }
        update() {
            this.y += this.speed;
            this.x += Math.sin(this.angle * Math.PI / 180);
            this.angle += this.spin;
            if (this.y > canvas.height) {
                this.y = -20;
                this.x = Math.random() * canvas.width;
            }
        }
        draw() {
            ctx.beginPath();
            ctx.fillStyle = this.color;
            ctx.globalAlpha = 0.7;
            // Draw a simple petal shape (ellipse)
            ctx.ellipse(this.x, this.y, this.size, this.size / 2, this.angle, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    for (let i = 0; i < 60; i++) petals.push(new Petal());

    function animatePetals() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        petals.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animatePetals);
    }
    animatePetals();

    // --- 4. GSAP ENHANCEMENTS ---
    if (window.gsap) {
        // Floating effect for paper blocks
        gsap.utils.toArray('.paper-block').forEach((block, i) => {
            gsap.to(block, {
                y: -10,
                duration: 2 + Math.random(),
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
                delay: i * 0.2
            });
        });

        // Washi tape tilt
        gsap.set(".washi-tape", { rotation: -15 });
    }
});

// --- 5. INTERACTIVE WISHES (LÌ XÌ) ---
function openLixi(element) {
    if (element.classList.contains('opened')) return;

    element.classList.add('opened');

    // Confetti effect
    confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.8 },
        colors: ['#ff0000', '#ffd700', '#ffffff']
    });

    // Animate opening
    gsap.to(element, {
        scale: 1.2,
        duration: 0.5,
        ease: "back.out(2)",
        onComplete: () => {
            gsap.to(element, { scale: 1.1, duration: 0.2 });
        }
    });

    console.log("🌸 Lời chúc Tết đã được mở!");
}

// Log loaded state
console.log("%c 🧧 TẾT SUM VẦY 2026 - MASTERPIECE LOADED 🧧", "color: #ff0000; font-size: 20px; font-weight: bold;");
