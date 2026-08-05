gsap.registerPlugin(ScrollTrigger);

/* ---------- Data ---------- */
const clients = [
    { name: "Ferrea Fashion", url: "https://ferreafashion.com/" },
    { name: "Panvel Placement", url: "https://www.panvelplacement.in/" },
    { name: "Am Analytics CPA", url: "https://amanalyticscpa.com/" },
    { name: "Taarangan Consultancy", url: "https://taarangan.com/" },
    { name: "Pratham Paool Foundation", url: "https://prathampaool.org/" },
    { name: "Shiv Aarogyam", url: "https://shivaarogyam.org/" },
];

const skillGroups = [
    { label: "Programming", items: [["Java", 90], ["Python", 80], ["C++", 75], ["JavaScript", 85]] },
    { label: "Frontend", items: [["React", 85], ["HTML", 95], ["CSS", 90], ["Tailwind", 88]] },
    { label: "Backend", items: [["Node.js", 82], ["Express", 80], ["REST APIs", 90]] },
    { label: "Databases", items: [["MongoDB", 80], ["SQL", 85], ["Firebase", 75]] },
    { label: "Tools", items: [["Git", 92], ["Docker", 65], ["GitHub", 90], ["Postman", 85]] },
    { label: "Currently Learning", items: [["Spring Boot", 60], ["Hibernate", 55], ["Microservices", 50], ["System Design", 65], ["Redis", 45], ["Kafka", 40]] },
];

/* ---------- Marquee logos ---------- */
const track = document.getElementById('marquee-track');
function logoCard(c) {
    const a = document.createElement('a');
    a.href = c.url; a.target = "_blank"; a.rel = "noopener noreferrer";
    a.className = "magnetic glass glow-border rounded-2xl px-8 py-6 flex items-center justify-center min-w-[220px] transition-transform hover:scale-105";
    a.innerHTML = `<span class="font-display text-lg tracking-wide text-subtext hover:text-text transition-colors whitespace-nowrap">${c.name}</span>`;
    return a;
}
[...clients, ...clients].forEach(c => track.appendChild(logoCard(c)));

/* ---------- Skills grid ---------- */
const skillsGrid = document.getElementById('skills-grid');
skillGroups.forEach(group => {
    const card = document.createElement('div');
    card.className = "glass glow-border card-hover rounded-2xl p-7 reveal";
    const bars = group.items.map(([name, val]) => `
    <div class="mt-4 first:mt-0">
      <div class="flex justify-between text-xs mb-1.5">
        <span class="text-text font-medium">${name}</span>
        <span class="text-subtext font-mono">${val}%</span>
      </div>
      <div class="h-1.5 rounded-full bg-white/5 overflow-hidden">
        <div class="skill-bar-fill h-full rounded-full" style="background:linear-gradient(90deg, var(--accent), var(--accent2))" data-target="${val}"></div>
      </div>
    </div>`).join('');
    card.innerHTML = `<h3 class="font-display font-semibold text-accent2 text-sm tracking-wide uppercase">${group.label}</h3>${bars}`;
    skillsGrid.appendChild(card);
});

/* ---------- Typing rotator ---------- */
// const roles = ["Backend Developer", "Java Developer", "Full Stack Developer"];
// const typedEl = document.getElementById('typed');
// let ri = 0, ci = 0, deleting = false;
// function typeLoop() {
//     const word = roles[ri];
//     if (!deleting) {
//         ci++; typedEl.textContent = word.slice(0, ci);
//         if (ci === word.length) { deleting = true; setTimeout(typeLoop, 1400); return; }
//     } else {
//         ci--; typedEl.textContent = word.slice(0, ci);
//         if (ci === 0) { deleting = false; ri = (ri + 1) % roles.length; }
//     }
//     setTimeout(typeLoop, deleting ? 40 : 80);
// }
// typeLoop();

const roles = [
    "Backend Developer",
    "Java Developer",
    "Full Stack Developer"
];

const role = document.getElementById("role");

let index = 0;

setInterval(() => {

    role.classList.add("slide-up");

    setTimeout(() => {

        index = (index + 1) % roles.length;

        role.textContent = roles[index];

        role.classList.remove("slide-up");
        role.classList.add("slide-down");

        requestAnimationFrame(() => {
            role.classList.remove("slide-down");
        });

    }, 450);

}, 2500);

/* ---------- Cursor glow + magnetic buttons ---------- */
const glow = document.getElementById('cursor-glow');
let mx = window.innerWidth / 2, my = window.innerHeight / 2, gx = mx, gy = my;
window.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
(function loop() {
    gx += (mx - gx) * 0.12; gy += (my - gy) * 0.12;
    glow.style.transform = `translate(${gx}px, ${gy}px) translate(-50%,-50%)`;
    requestAnimationFrame(loop);
})();

document.querySelectorAll('.magnetic').forEach(el => {
    el.addEventListener('mousemove', e => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top - r.height / 2;
        gsap.to(el, { x: x * 0.25, y: y * 0.25, duration: 0.4, ease: 'power3.out' });
    });
    el.addEventListener('mouseleave', () => {
        gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1,0.4)' });
    });
});

/* ---------- Hero parallax ---------- */
const heroVisual = document.getElementById('hero-visual');
if (heroVisual) {
    window.addEventListener('mousemove', e => {
        const px = (e.clientX / window.innerWidth - 0.5) * 20;
        const py = (e.clientY / window.innerHeight - 0.5) * 20;
        gsap.to(heroVisual, { rotateY: px * 0.4, rotateX: -py * 0.4, duration: 0.6, ease: 'power2.out', transformPerspective: 800 });
    });
}

/* ---------- Hero entrance ---------- */
gsap.to("#hero-copy .reveal", { opacity: 1, y: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out', delay: 0.2 });
gsap.fromTo("#hero-visual", { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 1.1, ease: 'power3.out', delay: 0.4 });

/* ---------- Scroll reveals ---------- */
document.querySelectorAll('.reveal').forEach(el => {
    if (el.closest('#hero-copy')) return;
    gsap.to(el, {
        opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%' }
    });
});

/* ---------- Skill bar fill on view ---------- */
document.querySelectorAll('.skill-bar-fill').forEach(bar => {
    ScrollTrigger.create({
        trigger: bar, start: 'top 90%',
        onEnter: () => gsap.to(bar, { width: bar.dataset.target + '%', duration: 1.2, ease: 'power2.out' })
    });
});

/* ---------- Counters ---------- */
document.querySelectorAll('[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count, 10);
    const suffix = el.dataset.suffix || '';
    ScrollTrigger.create({
        trigger: el, start: 'top 90%',
        onEnter: () => {
            let obj = { val: 0 };
            gsap.to(obj, {
                val: target, duration: 1.6, ease: 'power2.out',
                onUpdate: () => el.textContent = Math.round(obj.val) + suffix
            });
        }
    });
});

/* ---------- Particle canvas ---------- */
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
let particles = [];
function resize() {
    canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight;
}
function initParticles() {
    resize();
    const count = window.innerWidth < 768 ? 35 : 70;
    particles = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.6 + 0.4,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        a: Math.random() * 0.5 + 0.15
    }));
}
function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = canvas.width; if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height; if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(103,232,249,${p.a})`;
        ctx.fill();
    });
    requestAnimationFrame(drawParticles);
}
initParticles(); drawParticles();
window.addEventListener('resize', () => { resize(); });

/* ---------- Nav blur on scroll (subtle) ---------- */
ScrollTrigger.create({
    start: 'top -80',
    onUpdate: self => {
        document.querySelector('header .glass').style.boxShadow = self.progress > 0 || window.scrollY > 20
            ? '0 8px 30px -12px rgba(0,0,0,0.5)' : 'none';
    }
});

/*  FOR CURSOR */
const dot = document.querySelector(".cursor-dot");
const ring = document.querySelector(".cursor-ring");

let mouseX = 0;
let mouseY = 0;

let ringX = 0;
let ringY = 0;

document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    // Dot follows instantly
    dot.style.left = mouseX + "px";
    dot.style.top = mouseY + "px";
});

// Smooth trailing animation
function animate() {
    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;

    ring.style.left = ringX + "px";
    ring.style.top = ringY + "px";

    requestAnimationFrame(animate);
}

animate();

document.querySelectorAll("a, button").forEach((el) => {
    el.addEventListener("mouseenter", () => {
        ring.style.width = "60px";
        ring.style.height = "60px";
        ring.style.borderColor = "#fff";
    });

    el.addEventListener("mouseleave", () => {
        ring.style.width = "40px";
        ring.style.height = "40px";
        ring.style.borderColor = "rgba(255,255,255,0.45)";
    });
});


// Contact form submission

const contactForm = document.getElementById("contactForm");
const sendBtn = document.getElementById("sendBtn");

contactForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    sendBtn.disabled = true;
    sendBtn.innerHTML = "Sending...";

    const formData = {

        name: document.getElementById("name").value,

        email: document.getElementById("email").value,

        subject: document.getElementById("subject").value,

        message: document.getElementById("message").value

    };

    try {
        const response = await fetch("/api/contact", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(formData),
        });

        const data = await response.json();

        if (data.success) {

            showToast(true);

            contactForm.reset();

        } else {

            showToast(false, data.message);

        }

        sendBtn.disabled = false;
        sendBtn.innerHTML = `
<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
        d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
</svg>
Send Message`;

    } catch (err) {

        console.error(err);

        showToast(false, "Something went wrong. Please try again.");

        sendBtn.disabled = false;

        sendBtn.innerHTML = `
<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
        d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
</svg>
Send Message`;

    }

    sendBtn.disabled = false;
    sendBtn.innerHTML = "Send Message";

});


function showToast(success = true, message = "") {

    const toast = document.getElementById("toast");

    if (success) {
        toast.innerHTML = `
            <div class="font-semibold">✅ Message Sent!</div>
            <div class="text-sm text-gray-300 mt-1">
                I'll get back to you within 24 hours.
            </div>
        `;
        toast.classList.remove("border-#94A3B8");
        toast.classList.add("border-#94A3B8");
    } else {
        toast.innerHTML = `
            <div class="font-semibold">❌ Error</div>
            <div class="text-sm text-gray-300 mt-1">
                ${message}
            </div>
        `;
        toast.classList.remove("border-#94A3B8");
        toast.classList.add("border-#94A3B8");
    }

    toast.classList.remove("translate-x-[120%]", "opacity-0");
    toast.classList.add("translate-x-0", "opacity-100");

    setTimeout(() => {
        toast.classList.remove("translate-x-0", "opacity-100");
        toast.classList.add("translate-x-[120%]", "opacity-0");
    }, 4000);
}