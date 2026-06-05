/* ============================================
   OCEAN PORTFOLIO - JAVASCRIPT
   ============================================ */

// ============================================
// DEPTH-BASED COLOR TRANSITIONS
// ============================================

const depthColors = [
    { top: '#40E0D0', bottom: '#00CED1' },      // Surface (0-20%)
    { top: '#00BFFF', bottom: '#1E90FF' },      // Shallow (20-40%)
    { top: '#0000CD', bottom: '#00008B' },      // Mid-Depth (40-60%)
    { top: '#000080', bottom: '#000033' },      // Deep (60-80%)
    { top: '#000011', bottom: '#000005' }       // Abyss (80-100%)
];

const oceanBackground = document.getElementById('oceanBackground');
const fogOverlay = document.getElementById('fogOverlay');
const lightRays = document.getElementById('lightRays');

function updateOceanDepth() {
    const scrollPercent = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
    const depthIndex = Math.min(Math.floor(scrollPercent * 5), 4);
    const nextDepthIndex = Math.min(depthIndex + 1, 4);
    const interpolation = (scrollPercent * 5) % 1;
    
    const currentColor = depthColors[depthIndex];
    const nextColor = depthColors[nextDepthIndex];
    
    const topColor = interpolateColor(currentColor.top, nextColor.top, interpolation);
    const bottomColor = interpolateColor(currentColor.bottom, nextColor.bottom, interpolation);
    
    oceanBackground.style.background = `linear-gradient(180deg, ${topColor} 0%, ${bottomColor} 100%)`;
    
    // Update fog opacity based on depth
    const fogOpacity = scrollPercent * 0.6;
    fogOverlay.style.opacity = fogOpacity;
    
    // Fade out light rays as we go deeper
    const lightOpacity = Math.max(0.6 - scrollPercent * 0.8, 0);
    lightRays.style.opacity = lightOpacity;
    
    // Update nav dots
    updateNavDots(depthIndex);
}

function interpolateColor(color1, color2, factor) {
    const r1 = parseInt(color1.substr(1, 2), 16);
    const g1 = parseInt(color1.substr(3, 2), 16);
    const b1 = parseInt(color1.substr(5, 2), 16);
    
    const r2 = parseInt(color2.substr(1, 2), 16);
    const g2 = parseInt(color2.substr(3, 2), 16);
    const b2 = parseInt(color2.substr(5, 2), 16);
    
    const r = Math.round(r1 + (r2 - r1) * factor);
    const g = Math.round(g1 + (g2 - g1) * factor);
    const b = Math.round(b1 + (b2 - b1) * factor);
    
    return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
}

// ============================================
// NAVIGATION DOTS
// ============================================

const navDots = document.querySelectorAll('.nav-dot');
const sections = document.querySelectorAll('.section');

function updateNavDots(activeIndex) {
    navDots.forEach((dot, index) => {
        if (index === activeIndex) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}

navDots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        sections[index].scrollIntoView({ behavior: 'smooth' });
    });
});

// ============================================
// BUBBLES GENERATION
// ============================================

const bubblesContainer = document.getElementById('bubblesContainer');

function createBubbles() {
    const bubbleCount = 30;
    
    for (let i = 0; i < bubbleCount; i++) {
        const bubble = document.createElement('div');
        bubble.className = 'bubble';
        
        const size = Math.random() * 12 + 3;
        bubble.style.width = `${size}px`;
        bubble.style.height = `${size}px`;
        bubble.style.left = `${Math.random() * 100}%`;
        bubble.style.animationDuration = `${Math.random() * 10 + 15}s`;
        bubble.style.animationDelay = `${Math.random() * 15}s`;
        
        bubblesContainer.appendChild(bubble);
    }
}

// ============================================
// SEAWEED GENERATION
// ============================================

const seaweedContainer = document.getElementById('seaweedContainer');

function createSeaweed() {
    const seaweedCount = 15;
    
    for (let i = 0; i < seaweedCount; i++) {
        const seaweed = document.createElement('div');
        seaweed.className = 'seaweed';
        
        const height = Math.random() * 100 + 100;
        seaweed.style.height = `${height}px`;
        seaweed.style.left = `${Math.random() * 100}%`;
        seaweed.style.animationDelay = `${Math.random() * 3}s`;
        seaweed.style.animationDuration = `${Math.random() * 2 + 3}s`;
        
        seaweedContainer.appendChild(seaweed);
    }
}

// ============================================
// SEA CREATURES
// ============================================

const creaturesContainer = document.getElementById('creaturesContainer');

// SVG paths for creatures
const creatureSVGs = {
    fish1: '<path d="M20 50 Q30 40 50 45 Q70 50 80 45 Q90 40 100 50 Q90 60 80 55 Q60 60 50 55 Q30 50 20 50 Z M85 35 L95 25 L90 40 Z"/>',
    fish2: '<path d="M10 50 Q20 35 40 40 Q60 45 80 40 Q95 35 100 50 Q95 65 80 60 Q60 55 40 60 Q20 65 10 50 Z M85 30 L95 15 L90 35 Z"/>',
    jellyfish: '<path d="M50 20 C30 20 20 40 20 60 C20 75 30 80 35 85 C40 80 45 75 50 80 C55 75 60 80 65 85 C70 80 80 75 80 60 C80 40 70 20 50 20 Z M30 85 L25 100 M40 85 L40 100 M50 85 L50 100 M60 85 L60 100 M70 85 L75 100"/>',
    seahorse: '<path d="M60 20 Q70 15 75 25 Q80 35 75 45 Q70 55 65 60 Q60 65 55 60 Q50 55 52 45 Q55 35 60 30 Q50 35 45 45 Q40 55 42 65 Q45 75 50 80 L48 90 L52 90 L55 80 Q65 75 70 65 Q75 55 73 45 Q70 35 65 30 Q70 25 72 20 Z"/>',
    whale: '<path d="M20 80 Q40 60 100 55 Q160 50 220 60 Q280 70 320 85 Q360 100 380 110 Q360 120 320 115 Q280 110 220 105 Q160 100 100 105 Q60 110 40 115 Q20 105 20 80 Z M340 70 Q350 50 360 40 Q370 50 365 70 Q360 80 350 75 Q345 72 340 70 Z M80 70 Q90 60 100 65 Q95 75 85 75 Q80 73 80 70 Z"/>',
    octopus: '<ellipse cx="50" cy="40" rx="30" ry="25"/><path d="M30 60 Q25 80 20 95 M40 62 Q38 82 35 97 M50 63 Q50 83 50 98 M60 62 Q62 82 65 97 M70 60 Q75 80 80 95"/>'
};

function createCreature(type, className, top, left, delay, duration) {
    const creature = document.createElement('svg');
    creature.classList.add('creature', className);
    creature.setAttribute('viewBox', '0 0 100 100');
    creature.innerHTML = creatureSVGs[type];
    creature.style.top = top;
    creature.style.left = left;
    creature.style.animationDelay = delay;
    creature.style.animationDuration = duration;
    
    creaturesContainer.appendChild(creature);
}

function initializeCreatures() {
    // Small fish schools
    for (let i = 0; i < 8; i++) {
        const top = `${Math.random() * 60 + 20}%`;
        const left = `${Math.random() * 20 - 10}%`;
        const delay = `${Math.random() * 10}s`;
        const duration = `${Math.random() * 5 + 6}s`;
        createCreature('fish1', 'fish', top, left, delay, duration);
    }
    
    // Jellyfish
    for (let i = 0; i < 5; i++) {
        const top = `${Math.random() * 50 + 30}%`;
        const left = `${Math.random() * 80 + 10}%`;
        const delay = `${Math.random() * 6}s`;
        const duration = `${Math.random() * 4 + 4}s`;
        createCreature('jellyfish', 'jellyfish', top, left, delay, duration);
    }
    
    // Seahorses
    for (let i = 0; i < 3; i++) {
        const top = `${Math.random() * 40 + 40}%`;
        const left = `${Math.random() * 70 + 15}%`;
        const delay = `${Math.random() * 5}s`;
        const duration = `${Math.random() * 6 + 5}s`;
        createCreature('seahorse', 'seahorse', top, left, delay, duration);
    }
    
    // Whale (deep section only)
    createCreature('whale', 'whale', '70%', '-20%', '0s', '25s');
}

// ============================================
// SKILLS BUBBLES
// ============================================

const technicalSkills = ['Python', 'Java', 'HTML', 'CSS', 'JavaScript', 'C', 'C++', 'Video Editing', 'Photo Editing'];
const softSkills = ['Problem Solving', 'Communication', 'Teamwork', 'Adaptability', 'Time Management'];

function createSkillBubbles() {
    const techContainer = document.getElementById('technicalSkills');
    const softContainer = document.getElementById('softSkills');
    
    technicalSkills.forEach(skill => {
        const bubble = document.createElement('div');
        bubble.className = 'skill-bubble';
        bubble.textContent = skill;
        techContainer.appendChild(bubble);
    });
    
    softSkills.forEach(skill => {
        const bubble = document.createElement('div');
        bubble.className = 'skill-bubble';
        bubble.textContent = skill;
        softContainer.appendChild(bubble);
    });
}

// ============================================
// SCROLL EVENT LISTENER
// ============================================

let ticking = false;

function onScroll() {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            updateOceanDepth();
            ticking = false;
        });
        ticking = true;
    }
}

// ============================================
// PARALLAX EFFECT
// ============================================

function updateParallax() {
    const scrollY = window.scrollY;
    const rocks = document.querySelectorAll('.rock-wall');
    const creatures = document.querySelectorAll('.creature');
    
    rocks.forEach((rock, index) => {
        const speed = 0.2;
        const yPos = -(scrollY * speed);
        rock.style.transform = `translateY(${yPos}px)`;
    });
    
    creatures.forEach((creature, index) => {
        const speed = 0.5;
        const yPos = -(scrollY * speed);
        creature.style.transform += ` translateY(${yPos}px)`;
    });
}

// ============================================
// INITIALIZATION
// ============================================

function init() {
    createBubbles();
    createSeaweed();
    initializeCreatures();
    createSkillBubbles();
    
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('scroll', updateParallax, { passive: true });
    
    // Initial call
    updateOceanDepth();
}

// Start the application
document.addEventListener('DOMContentLoaded', init);

// ============================================
// SMOOTH REVEAL ANIMATIONS
// ============================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards and sections
document.querySelectorAll('.content-card, .project-card, .skill-category').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.8s ease-out';
    observer.observe(el);
});