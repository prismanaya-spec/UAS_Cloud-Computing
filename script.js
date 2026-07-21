console.log("✅ Portofolio - Putu Prismanaya Pramaditha");

// ===== ANIMASI NAVIGASI =====
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.section');

// Variabel untuk animasi bergantian
const animations = ['pop-in', 'fade-slide', 'bounce-in', 'glow-in'];
let animationIndex = 0;

// Fungsi untuk menghapus semua animasi
function removeAllAnimations() {
    sections.forEach(section => {
        section.classList.remove('pop-in', 'fade-slide', 'bounce-in', 'glow-in');
    });
}

// Fungsi untuk menampilkan section dengan animasi
function showSectionWithAnimation(targetId) {
    const targetSection = document.getElementById(targetId);
    if (!targetSection) return;

    removeAllAnimations();

    const animClass = animations[animationIndex % animations.length];
    animationIndex++;

    sections.forEach(s => s.classList.remove('visible'));

    targetSection.classList.add(animClass);

    setTimeout(() => {
        targetSection.classList.add('visible');
    }, 100);

    setTimeout(() => {
        targetSection.classList.remove(animClass);
    }, 800);

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-target') === targetId) {
            link.classList.add('active');
        }
    });
}

// ===== EVENT CLICK NAVIGASI =====
navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();

        const targetId = this.getAttribute('data-target');

        const targetSection = document.getElementById(targetId);
        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }

        showSectionWithAnimation(targetId);
        createRipple(e, this);
    });
});

// ===== RIPPLE EFFECT =====
function createRipple(event, element) {
    const ripple = document.createElement('span');
    ripple.classList.add('ripple');

    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);

    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = (event.clientX - rect.left - size / 2) + 'px';
    ripple.style.top = (event.clientY - rect.top - size / 2) + 'px';

    element.appendChild(ripple);

    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// ===== OBSERVER UNTUK SCROLL =====
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            if (!entry.target.classList.contains('visible')) {
                entry.target.classList.add('visible');
            }
        }
    });
}, { threshold: 0.15 });

sections.forEach(section => {
    observer.observe(section);
});

// ===== SET SECTION PERTAMA VISIBLE SAAT LOAD =====
window.addEventListener('load', () => {
    const firstSection = document.getElementById('beranda');
    if (firstSection) {
        setTimeout(() => {
            firstSection.classList.add('visible');
        }, 300);
    }
});

// ===== ACTIVE LINK SAAT SCROLL =====
window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-target') === current) {
            link.classList.add('active');
        }
    });
});