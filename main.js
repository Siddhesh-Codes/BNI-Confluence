// 1. COUNTDOWN TIMER
const countDownDate = new Date("Jan 21, 2026 09:00:00").getTime();
const countdownTimer = setInterval(function() {
    const now = new Date().getTime();
    const distance = countDownDate - now;
    
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    
    document.getElementById("countdown").innerText = `${days}d ${hours}h ${minutes}m TO LAUNCH`;
}, 1000);

// 2. MOBILE MENU TOGGLE
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const closeMenuBtn = document.getElementById('close-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-link');

mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.remove('hidden');
    setTimeout(() => mobileMenu.classList.remove('opacity-0'), 10);
});

closeMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.add('opacity-0');
    setTimeout(() => mobileMenu.classList.add('hidden'), 300);
});

mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('opacity-0');
        setTimeout(() => mobileMenu.classList.add('hidden'), 300);
    });
});

// 3. EXHIBITOR DIRECTORY
const exhibitors = [
    { name: "Alpha Technologies", category: "Tech", logo: "A" },
    { name: "Beta Consulting", category: "Business", logo: "B" },
    { name: "Gamma Innovations", category: "Tech", logo: "G" },
    { name: "Delta Finance", category: "Finance", logo: "D" },
    { name: "Epsilon Marketing", category: "Marketing", logo: "E" },
    { name: "Zeta Real Estate", category: "Real Estate", logo: "Z" },
    { name: "Eta Healthcare", category: "Healthcare", logo: "H" },
    { name: "Theta Education", category: "Education", logo: "T" },
    { name: "Iota Logistics", category: "Logistics", logo: "I" }
];

const directoryGrid = document.getElementById('directory-grid');
const directoryFilters = document.getElementById('directory-filters');

// Get unique categories
const categories = ['All', ...new Set(exhibitors.map(ex => ex.category))];

// Create filter buttons
categories.forEach((cat, index) => {
    const btn = document.createElement('button');
    btn.className = `px-4 py-2 rounded-full text-sm font-medium transition ${
        index === 0 
            ? 'bg-white text-black' 
            : 'bg-white/10 text-white hover:bg-white/20'
    }`;
    btn.textContent = cat;
    btn.onclick = () => filterExhibitors(cat, btn);
    directoryFilters.appendChild(btn);
});

// Render exhibitors
function renderExhibitors(list) {
    directoryGrid.innerHTML = '';
    list.forEach(ex => {
        const card = document.createElement('div');
        card.className = 'bg-black/40 p-6 rounded-2xl hover:bg-black/60 transition-all cursor-pointer group';
        card.innerHTML = `
            <div class="flex items-center gap-4">
                <div class="w-12 h-12 bg-bni-red rounded-full flex items-center justify-center font-bold text-lg">
                    ${ex.logo}
                </div>
                <div class="flex-1">
                    <h4 class="font-bold group-hover:text-bni-red transition">${ex.name}</h4>
                    <p class="text-xs text-gray-400">${ex.category}</p>
                </div>
                <i class="fas fa-arrow-right text-gray-400 opacity-0 group-hover:opacity-100 transition"></i>
            </div>
        `;
        directoryGrid.appendChild(card);
    });
}

// Filter function
function filterExhibitors(category, clickedBtn) {
    // Update button styles
    directoryFilters.querySelectorAll('button').forEach(btn => {
        btn.className = 'px-4 py-2 rounded-full text-sm font-medium transition bg-white/10 text-white hover:bg-white/20';
    });
    clickedBtn.className = 'px-4 py-2 rounded-full text-sm font-medium transition bg-white text-black';
    
    // Filter and render
    const filtered = category === 'All' 
        ? exhibitors 
        : exhibitors.filter(ex => ex.category === category);
    renderExhibitors(filtered);
}

// Initial render
renderExhibitors(exhibitors);

// 4. NAVBAR SCROLL EFFECT
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.classList.add('floating-nav');
    } else {
        navbar.classList.remove('floating-nav');
    }
    
    lastScroll = currentScroll;
});
