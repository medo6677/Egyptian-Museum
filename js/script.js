// Initialize AOS (Animate On Scroll)
AOS.init({
    once: true, // whether animation should happen only once - while scrolling down
    offset: 100, // offset (in px) from the original trigger point
    duration: 1000, // values from 0 to 3000, with step 50ms
    easing: 'ease-out-cubic', // default easing for AOS animations
});

// Navbar Background Change on Scroll
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('navbar-scrolled');
        navbar.classList.remove('glass-nav');
    } else {
        navbar.classList.add('glass-nav');
        navbar.classList.remove('navbar-scrolled');
    }
});

// Smooth Scrolling for Anchor Links (Polyfill for older browsers if needed, but CSS scroll-behavior covers most)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth'
            });
            
            // Close mobile menu if open
            const navbarCollapse = document.querySelector('.navbar-collapse');
            if (navbarCollapse.classList.contains('show')) {
                const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
                    toggle: true
                });
                bsCollapse.hide();
            }
        }
    });
});
// Active Link Highlighting on Scroll
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    const scrollY = window.scrollY || window.pageYOffset;
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        const inView = scrollY >= (sectionTop - 200) && scrollY < (sectionTop + sectionHeight - 200);
        if (inView) {
            current = section.getAttribute('id');
        }
    });

    // Default to hero when at very top
    if (!current && sections.length) {
        current = sections[0].getAttribute('id');
    }

    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href') || '';
        if (current && href.includes(`#${current}`)) {
            link.classList.add('active');
        }
    });
});

// Treasure Hunt Game Logic
const treasures = [
    { id: "mask", name: "قناع توت عنخ آمون", description: "القناع الجنائزي الذهبي، أيقونة مصر القديمة وأشهر قطعة أثرية في العالم." },
    { id: "throne", name: "عرش الملك", description: "كرسي العرش المغطى بالذهب والمطعم بالأحجار الكريمة، يصور الملك وزوجته." },
    { id: "jewelry", name: "حُلي الملك", description: "مجموعة رائعة من القلائد والأساور الذهبية التي كان يرتديها الملك." },
    { id: "chest", name: "الصندوق الجنائزي", description: "صندوق خشبي مطلي بالذهب كان يستخدم لحفظ الأواني الكانوبية." }
];

const collectedTreasures = new Set();
const totalTreasures = treasures.length;

// DOM Elements
const treasureIcons = document.querySelectorAll('.treasure-icon');
const treasureCountSpan = document.getElementById('treasure-count');
const treasurePopup = document.getElementById('treasure-popup');
const popupTitle = document.getElementById('popup-title');
const popupDesc = document.getElementById('popup-desc');
const popupClose = document.getElementById('popup-close');
const winModal = new bootstrap.Modal(document.getElementById('winModal'));

// Initialize Game
function initGame() {
    updateProgress();
    
    treasureIcons.forEach(icon => {
        icon.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent triggering parent click events (like modals)
            const id = icon.getAttribute('data-id');
            collectTreasure(id, icon);
        });
    });

    popupClose.addEventListener('click', hidePopup);
}

// Collect Treasure
function collectTreasure(id, iconElement) {
    if (collectedTreasures.has(id)) return;

    // Add to collected set
    collectedTreasures.add(id);
    
    // Visual updates
    iconElement.classList.add('found');
    iconElement.innerHTML = '✓'; // Change icon to checkmark
    
    // Update progress
    updateProgress();
    
    // Show info popup
    const treasure = treasures.find(t => t.id === id);
    if (treasure) {
        showPopup(treasure);
    }

    // Check win condition
    if (collectedTreasures.size === totalTreasures) {
        setTimeout(() => {
            hidePopup();
            winModal.show();
            triggerConfetti(); // Optional: Add confetti effect if desired
        }, 1500);
    }
}

// Update Progress UI
function updateProgress() {
    treasureCountSpan.textContent = `${collectedTreasures.size} / ${totalTreasures}`;
    
    // Optional: Add animation to counter
    treasureCountSpan.classList.add('pulse-animation');
    setTimeout(() => treasureCountSpan.classList.remove('pulse-animation'), 500);
}

// Show Popup
function showPopup(treasure) {
    popupTitle.textContent = treasure.name;
    popupDesc.textContent = treasure.description;
    treasurePopup.style.display = 'block';
    
    // Auto hide after 5 seconds
    setTimeout(hidePopup, 5000);
}

function hidePopup() {
    treasurePopup.style.display = 'none';
}

// Initialize on load
document.addEventListener('DOMContentLoaded', initGame);

// Simple Confetti Effect (Bonus)
function triggerConfetti() {
    // This is a placeholder for a confetti effect. 
    // Since we don't have a library, we can just log or do a simple CSS animation.
    console.log("Confetti! You won!");
}
