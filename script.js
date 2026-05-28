// =========================================================
// Travique — Smart Travel Planner
// Premium travel website interactions (Vanilla JS only)
// =========================================================

document.addEventListener('DOMContentLoaded', () => {
    const STORAGE_KEYS = {
        theme: 'travique-theme',
        favorites: 'travique-favorites',
        plannerNotes: 'travique-planner-notes',
        plannerChecklist: 'travique-planner-checklist',
        plannerBudget: 'travique-planner-budget',
        plannerDates: 'travique-planner-dates',
        newsletter: 'travique-newsletter-list',
        contactLeads: 'travique-contact-leads',
    };


    const state = {
        favorites: JSON.parse(localStorage.getItem(STORAGE_KEYS.favorites)) || [],
        currentDestinationId: null,
        currentPackageId: null,
        bookingBasePrice: 0,
        testimonialIndex: 0,
        currency: 'USD',
    };
    const currencyRates = {
        USD: 1,
        EUR: 0.92,
        INR: 83,
        GBP: 0.79,
        AED: 3.67,
        JPY: 157,
    };
    const currencySymbols = {
        USD: "$",
        INR: "₹",
        EUR: "€",
        GBP: "£",
        AED: "د.إ",
        JPY: "¥"
    };

    const destinations = [
        {
            id: 1,
            name: 'Paris',
            price: 1890,
            rating: 4.8,
            description: 'Romantic avenues, Michelin dining, couture shopping, and iconic city elegance.',
            duration: '5 Days',
            weather: '18°C • Spring Glow',
            continent: 'Europe',
            tripType: 'Romantic',
            popularity: 96,
            budget: 'mid',
            image: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=1200&q=80',
            gallery: [
                'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=1200&q=80',
                'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80',
                'https://images.unsplash.com/photo-1522093007474-d86e9bf7ba6f?auto=format&fit=crop&w=1200&q=80'
            ],
            attractions: ['Eiffel Tower', 'Louvre Museum', 'Seine River Cruise', 'Montmartre'],
            budgetEstimate: '$2,500 – $5,500',
            bestSeason: 'April to June',
            tips: ['Reserve fine dining early', 'Use metro passes for fast city movement', 'Evenings are perfect for Seine views'],
            mapLabel: 'Paris, France'
        },
        {
            id: 2,
            name: 'Bali',
            price: 1490,
            rating: 4.7,
            description: 'Wellness retreats, lush rice terraces, beach clubs, and private villa serenity.',
            duration: '6 Days',
            weather: '27°C • Tropical',
            continent: 'Asia',
            tripType: 'Wellness',
            popularity: 94,
            budget: 'budget',
            image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80',
            gallery: [
                'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80',
                'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?auto=format&fit=crop&w=1200&q=80',
                'https://images.unsplash.com/photo-1518546305927-5a555bb7020d?auto=format&fit=crop&w=1200&q=80'
            ],
            attractions: ['Ubud Forest', 'Tanah Lot', 'Nusa Penida', 'Seminyak Beach Clubs'],
            budgetEstimate: '$1,900 – $4,200',
            bestSeason: 'May to September',
            tips: ['Book sunrise excursions early', 'Pack light breathable outfits', 'Choose villa zones based on desired vibe'],
            mapLabel: 'Bali, Indonesia'
        },
        {
            id: 3,
            name: 'Dubai',
            price: 2590,
            rating: 4.9,
            description: 'Futuristic skyline, desert experiences, luxury shopping, and elite hospitality.',
            duration: '4 Days',
            weather: '31°C • Sunny',
            continent: 'Asia',
            tripType: 'Luxury',
            popularity: 98,
            budget: 'luxury',
            image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80',
            gallery: [
                'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80',
                'https://images.unsplash.com/photo-1526495124232-a04e1849168c?auto=format&fit=crop&w=1200&q=80',
                'https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1200&q=80'
            ],
            attractions: ['Burj Khalifa', 'Palm Jumeirah', 'Desert Safari', 'Dubai Mall'],
            budgetEstimate: '$3,200 – $8,000',
            bestSeason: 'November to March',
            tips: ['Opt for evening desert experiences', 'Reserve observation deck slots ahead', 'Luxury brunches book out fast'],
            mapLabel: 'Dubai, UAE'
        },
        {
            id: 4,
            name: 'Switzerland',
            price: 2890,
            rating: 4.9,
            description: 'Alpine luxury trains, serene lakes, snow panoramas, and refined mountain stays.',
            duration: '7 Days',
            weather: '9°C • Alpine Breeze',
            continent: 'Europe',
            tripType: 'Adventure',
            popularity: 92,
            budget: 'luxury',
            image: 'https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=1200&q=80',
            gallery: [
                'https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=1200&q=80',
                'https://images.unsplash.com/photo-1508261305437-b47b91cf0d95?auto=format&fit=crop&w=1200&q=80',
                'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=1200&q=80'
            ],
            attractions: ['Zermatt', 'Jungfraujoch', 'Lucerne', 'Glacier Express'],
            budgetEstimate: '$3,500 – $9,000',
            bestSeason: 'December to March / June to September',
            tips: ['Layer clothing for mountain weather', 'Secure scenic rail seats in advance', 'Use Swiss Travel Pass for flexibility'],
            mapLabel: 'Swiss Alps'
        },
        {
            id: 5,
            name: 'Tokyo',
            price: 2190,
            rating: 4.8,
            description: 'Neon energy, omakase dining, designer districts, and immersive cultural contrasts.',
            duration: '5 Days',
            weather: '20°C • Clear',
            continent: 'Asia',
            tripType: 'Urban',
            popularity: 95,
            budget: 'mid',
            image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1200&q=80',
            gallery: [
                'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1200&q=80',
                'https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?auto=format&fit=crop&w=1200&q=80',
                'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1200&q=80'
            ],
            attractions: ['Shibuya', 'Asakusa', 'TeamLab', 'Tsukiji'],
            budgetEstimate: '$2,800 – $6,500',
            bestSeason: 'March to May / October to November',
            tips: ['Use IC cards for transport', 'Book omakase and skyline bars early', 'Neighborhood hopping is part of the experience'],
            mapLabel: 'Tokyo, Japan'
        },
        {
            id: 6,
            name: 'Maldives',
            price: 3290,
            rating: 4.95,
            description: 'Overwater villas, crystal lagoons, barefoot luxury, and wellness by the sea.',
            duration: '6 Days',
            weather: '29°C • Ocean Calm',
            continent: 'Asia',
            tripType: 'Luxury',
            popularity: 99,
            budget: 'luxury',
            image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=80',
            gallery: [
                'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=80',
                'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=1200&q=80',
                'https://images.unsplash.com/photo-1589979481223-deb893043163?auto=format&fit=crop&w=1200&q=80'
            ],
            attractions: ['Private Sandbanks', 'Coral Diving', 'Sunset Cruises', 'Overwater Spa'],
            budgetEstimate: '$4,500 – $12,000',
            bestSeason: 'November to April',
            tips: ['Check seaplane timing carefully', 'Sun protection is essential', 'Consider all-inclusive luxury packages'],
            mapLabel: 'Maldives Islands'
        },
        {
            id: 7,
            name: 'Santorini',
            price: 2390,
            rating: 4.85,
            description: 'Cliffside suites, caldera sunsets, whitewashed charm, and boutique island glamour.',
            duration: '5 Days',
            weather: '24°C • Breezy',
            continent: 'Europe',
            tripType: 'Romantic',
            popularity: 97,
            budget: 'luxury',

            image: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?auto=format&fit=crop&w=1200&q=80',

            gallery: [
                'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?auto=format&fit=crop&w=1200&q=80',
                'https://images.unsplash.com/photo-1578922746465-3a80a228f223?auto=format&fit=crop&w=1200&q=80',
                'https://images.unsplash.com/photo-1601581875309-fafbf2d3ed3a?auto=format&fit=crop&w=1200&q=80'
            ],

            attractions: ['Oia Sunset', 'Red Beach', 'Catamaran Cruise', 'Fira Dining'],
            budgetEstimate: '$3,000 – $7,200',
            bestSeason: 'May to September',
            tips: ['Stay near Oia for sunset luxury', 'Reserve caldera restaurants ahead', 'Travel light through hillside lanes'],
            mapLabel: 'Santorini, Greece'
        },
        {
            id: 8,
            name: 'New York',
            price: 1990,
            rating: 4.75,
            description: 'Skyline views, iconic culture, Broadway nights, and high-energy premium city living.',
            duration: '4 Days',
            weather: '16°C • City Cool',
            continent: 'North America',
            tripType: 'Urban',
            popularity: 93,
            budget: 'mid',
            image: 'https://images.unsplash.com/photo-1499092346589-b9b6be3e94b2?auto=format&fit=crop&w=1200&q=80',
            gallery: [
                'https://images.unsplash.com/photo-1499092346589-b9b6be3e94b2?auto=format&fit=crop&w=1200&q=80',
                'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1200&q=80',
                'https://images.unsplash.com/photo-1496588152823-e7dff1d76082?auto=format&fit=crop&w=1200&q=80'
            ],
            attractions: ['Central Park', 'Broadway', 'Hudson Yards', 'SoHo'],
            budgetEstimate: '$2,700 – $6,800',
            bestSeason: 'April to June / September to November',
            tips: ['Book observation decks before sunset', 'Walk neighborhoods for the best finds', 'Use metro for efficient movement'],
            mapLabel: 'New York City, USA'
        },
    ];

    const packages = [
        {
            id: 'pkg-1',
            title: 'Maldives Overwater Prestige',
            image: 'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=1200&q=80',
            duration: '6 Nights',
            price: 3890,
            badge: 'Luxury Signature',
            destination: 'Maldives',
            services: ['Private seaplane transfer', 'Overwater villa stay', 'Sunset cruise dinner', 'Spa & snorkeling access'],
            plan: 'Day 1 arrival and lagoon rest, Day 2 wellness retreat, Day 3 reef excursion, Day 4 private sandbank dinner, Day 5 yacht leisure, Day 6 island photography journey.'
        },
        {
            id: 'pkg-2',
            title: 'Dubai Skyline Elite',
            image: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1200&q=80',
            duration: '4 Nights',
            price: 2790,
            badge: 'VIP Urban',
            destination: 'Dubai',
            services: ['5-star downtown suite', 'Burj Khalifa priority access', 'Desert safari premium camp', 'Private airport chauffeur'],
            plan: 'Skyline welcome, luxury dining itinerary, curated shopping guidance, and premium desert escape with gourmet lounge.'
        },
        {
            id: 'pkg-3',
            title: 'Santorini Romance Escape',
            image: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?auto=format&fit=crop&w=1200&q=80',
            duration: '5 Nights',
            price: 3190,
            badge: 'Couples Favorite',
            destination: 'Santorini',
            services: ['Caldera-view suite', 'Private catamaran cruise', 'Sunset tasting dinner', 'Boutique transfer service'],
            plan: 'A serene itinerary with cliffside mornings, curated dining, sea experiences, and private sunset moments.'
        },
        {
            id: 'pkg-4',
            title: 'Swiss Alpine Grand Tour',
            image: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=1200&q=80',
            duration: '7 Nights',
            price: 4290,
            badge: 'Grand Expedition',
            destination: 'Switzerland',
            services: ['Luxury scenic rail pass', 'Boutique alpine lodges', 'Glacier dining experience', 'Private mountain guide'],
            plan: 'A panoramic blend of iconic rail journeys, mountain experiences, lakeside stays, and gourmet alpine evenings.'
        },
    ];

    const testimonials = [
        {
            name: 'Sophia Bennett',
            role: 'Luxury Explorer',
            image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80',
            review: 'Travique made our Santorini anniversary seamless. The planner, booking flow, and favorites system felt like a real concierge experience.',
            rating: 5,
        },
        {
            name: 'Daniel Park',
            role: 'Frequent Global Traveler',
            image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80',
            review: 'I loved how premium the experience felt. Dynamic destination filtering and the booking calculator made planning Dubai surprisingly effortless.',
            rating: 5,
        },
        {
            name: 'Maya Rodriguez',
            role: 'Wellness Retreat Lover',
            image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=800&q=80',
            review: 'The Bali and Maldives curation was stunning. Travique feels modern, elegant, and actually useful for keeping all my trip details organized.',
            rating: 5,
        }
    ];

    // ---------------------------------------------------------
    // Element references
    // ---------------------------------------------------------
    const body = document.body;
    const loaderScreen = document.getElementById('loaderScreen');
    const particlesContainer = document.getElementById('particles');
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
    const header = document.getElementById('siteHeader');
    const themeToggle = document.getElementById('themeToggle');
    const scrollProgress = document.getElementById('scrollProgress');
    const backToTop = document.getElementById('backToTop');
    const destinationsGrid = document.getElementById('destinationsGrid');
    const favoritesGrid = document.getElementById('favoritesGrid');
    const packagesGrid = document.getElementById('packagesGrid');
    const heroSearchInput = document.getElementById('heroSearchInput');
    const heroSearchBtn = document.getElementById('heroSearchBtn');
    const destinationSearch = document.getElementById('destinationSearch');
    const budgetFilter = document.getElementById('budgetFilter');
    const ratingFilter = document.getElementById('ratingFilter');
    const continentFilter = document.getElementById('continentFilter');
    const tripTypeFilter = document.getElementById('tripTypeFilter');
    const sortFilter = document.getElementById('sortFilter');
    const typingText = document.getElementById('typingText');
    const detailsModal = document.getElementById('detailsModal');
    const detailsModalContent = document.getElementById('detailsModalContent');
    const bookingModal = document.getElementById('bookingModal');
    const bookingForm = document.getElementById('bookingForm');
    const bookingSummaryContent = document.getElementById('bookingSummaryContent');
    const bookingPackageId = document.getElementById('bookingPackageId');
    const travelerCount = document.getElementById('travelerCount');
    const roomType = document.getElementById('roomType');
    const transferOption = document.getElementById('transferOption');
    const bookingDate = document.getElementById('bookingDate');
    const decreaseTravelers = document.getElementById('decreaseTravelers');
    const increaseTravelers = document.getElementById('increaseTravelers');
    const toastContainer = document.getElementById('toastContainer');
    const newsletterForm = document.getElementById('newsletterForm');
    const newsletterEmail = document.getElementById('newsletterEmail');
    const footerNewsletterForm = document.getElementById('footerNewsletterForm');
    const footerNewsletterEmail = document.getElementById('footerNewsletterEmail');
    const contactForm = document.getElementById('contactForm');
    const testimonialTrack = document.getElementById('testimonialTrack');
    const testimonialDots = document.getElementById('testimonialDots');

    // Planner elements
    const tripNotes = document.getElementById('tripNotes');
    const saveNotesBtn = document.getElementById('saveNotesBtn');
    const startDate = document.getElementById('startDate');
    const endDate = document.getElementById('endDate');
    const saveDatesBtn = document.getElementById('saveDatesBtn');
    const checklistInput = document.getElementById('checklistInput');
    const addChecklistBtn = document.getElementById('addChecklistBtn');
    const checklistItems = document.getElementById('checklistItems');
    const removeCompletedBtn = document.getElementById('removeCompletedBtn');
    const budgetFlight = document.getElementById('budgetFlight');
    const budgetStay = document.getElementById('budgetStay');
    const budgetFood = document.getElementById('budgetFood');
    const budgetActivities = document.getElementById('budgetActivities');
    const saveBudgetBtn = document.getElementById('saveBudgetBtn');
    const budgetTotal = document.getElementById('budgetTotal');
    const progressValue = document.getElementById('progressValue');
    const progressBarFill = document.getElementById('progressBarFill');
    const progressHint = document.getElementById('progressHint');
    const plannerChecklistCount = document.getElementById('plannerChecklistCount');
    const plannerDaysCount = document.getElementById('plannerDaysCount');
    const plannerNotesStatus = document.getElementById('plannerNotesStatus');

    // ---------------------------------------------------------
    // Utility functions
    // ---------------------------------------------------------
    function currency(value) {
        const symbols = {
            USD: '$',
            EUR: '€',
            INR: '₹',
            GBP: '£',
            AED: 'د.إ ',
            JPY: '¥',
        };

        const rate = currencyRates[state.currency];
        const converted = Math.round(value * rate);

        return `${symbols[state.currency]}${converted.toLocaleString()}`;
    }
    const isEmailValid = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

    const saveToStorage = (key, value) => localStorage.setItem(key, JSON.stringify(value));

    function showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        const iconMap = {
            success: 'fa-circle-check',
            error: 'fa-circle-xmark',
            warning: 'fa-triangle-exclamation',
        };
        toast.innerHTML = `
      <i class="fa-solid ${iconMap[type] || iconMap.success}"></i>
      <div>
        <strong>${type.charAt(0).toUpperCase() + type.slice(1)}</strong>
        <p>${message}</p>
      </div>
    `;
        toastContainer.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(120%)';
            setTimeout(() => toast.remove(), 350);
        }, 3200);
    }

    function closeMobileMenu() {
        navLinks.classList.remove('open');
        navToggle.classList.remove('active');
    }

    function openModal(modal) {
        modal.classList.add('active');
        modal.setAttribute('aria-hidden', 'false');
        body.classList.add('modal-open');
    }

    function closeModal(modal) {
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
        if (!document.querySelector('.modal-overlay.active')) {
            body.classList.remove('modal-open');
        }
    }

    function createSkeletonCards() {
        destinationsGrid.innerHTML = '';
        for (let i = 0; i < 8; i += 1) {
            const skeleton = document.createElement('div');
            skeleton.className = 'skeleton-card';
            destinationsGrid.appendChild(skeleton);
        }
    }

    function setTodayMinDate() {
        const today = new Date().toISOString().split('T')[0];
        bookingDate.min = today;
        startDate.min = today;
        endDate.min = today;
    }

    // ---------------------------------------------------------
    // Theme handling
    // ---------------------------------------------------------
    function applyTheme(theme) {
        body.classList.toggle('light-mode', theme === 'light');
        themeToggle.innerHTML = theme === 'light'
            ? '<i class="fa-solid fa-sun"></i>'
            : '<i class="fa-solid fa-moon"></i>';
        localStorage.setItem(STORAGE_KEYS.theme, theme);
    }

    function initTheme() {
        const savedTheme = localStorage.getItem(STORAGE_KEYS.theme) || 'dark';
        applyTheme(savedTheme);
        themeToggle.addEventListener('click', () => {
            const next = body.classList.contains('light-mode') ? 'dark' : 'light';
            applyTheme(next);
        });
    }

    // ---------------------------------------------------------
    // Loader / particles / typing
    // ---------------------------------------------------------
    function initLoader() {
        window.addEventListener('load', () => {
            setTimeout(() => loaderScreen.classList.add('hidden'), 850);
        });
    }

    function generateParticles() {
        const particleCount = window.innerWidth < 768 ? 18 : 30;
        particlesContainer.innerHTML = '';
        for (let i = 0; i < particleCount; i += 1) {
            const particle = document.createElement('span');
            particle.className = 'particle';
            particle.style.left = `${Math.random() * 100}%`;
            particle.style.animationDuration = `${10 + Math.random() * 12}s`;
            particle.style.animationDelay = `${Math.random() * 8}s`;
            particle.style.opacity = `${0.12 + Math.random() * 0.6}`;
            particle.style.transform = `scale(${0.6 + Math.random()})`;
            particlesContainer.appendChild(particle);
        }
    }

    function initTypingText() {
        const words = ['luxury escapes', 'smart itineraries', 'seamless bookings', 'immersive journeys'];
        let wordIndex = 0;
        let charIndex = 0;
        let deleting = false;

        function type() {
            const currentWord = words[wordIndex];
            typingText.textContent = deleting
                ? currentWord.slice(0, charIndex--)
                : currentWord.slice(0, charIndex++);

            let speed = deleting ? 50 : 85;
            if (!deleting && charIndex === currentWord.length + 1) {
                deleting = true;
                speed = 1400;
            }
            if (deleting && charIndex === -1) {
                deleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                speed = 240;
            }
            setTimeout(type, speed);
        }

        type();
    }

    // ---------------------------------------------------------
    // Scroll-based UI behavior
    // ---------------------------------------------------------
    function updateScrollEffects() {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        scrollProgress.style.width = `${progress}%`;
        header.classList.toggle('scrolled', scrollTop > 24);
        backToTop.classList.toggle('show', scrollTop > 500);
    }

    function initSmoothScrollAndNav() {
        document.querySelectorAll('a[href^="#"]').forEach((link) => {
            link.addEventListener('click', (event) => {
                const targetId = link.getAttribute('href');
                if (!targetId || targetId === '#') return;
                const target = document.querySelector(targetId);
                if (!target) return;
                event.preventDefault();
                const offset = header.offsetHeight + 20;
                const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({ top, behavior: 'smooth' });
                closeMobileMenu();
            });
        });

        const sections = [...document.querySelectorAll('main section[id]')];
        const navAnchors = [...document.querySelectorAll('.nav-link')];

        function highlightNav() {
            const scrollPosition = window.scrollY + header.offsetHeight + 80;
            sections.forEach((section) => {
                const top = section.offsetTop;
                const bottom = top + section.offsetHeight;
                if (scrollPosition >= top && scrollPosition < bottom) {
                    navAnchors.forEach((a) => a.classList.remove('active'));
                    const active = navAnchors.find((a) => a.getAttribute('href') === `#${section.id}`);
                    if (active) active.classList.add('active');
                }
            });
        }

        window.addEventListener('scroll', highlightNav);
        highlightNav();
    }

    // ---------------------------------------------------------
    // Reveal animations
    // ---------------------------------------------------------
    function initRevealAnimations() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.16 });

        document.querySelectorAll('.reveal, .zoom-reveal').forEach((el) => observer.observe(el));
    }

    // ---------------------------------------------------------
    // Counters
    // ---------------------------------------------------------
    function initCounters() {
        const counters = document.querySelectorAll('[data-counter]');
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                const counter = entry.target;
                const target = Number(counter.dataset.counter);
                const duration = 1800;
                const start = performance.now();

                function animate(now) {
                    const progress = Math.min((now - start) / duration, 1);
                    const value = Math.floor(progress * target);
                    counter.textContent = target >= 1000 ? `${Math.round(value / 100) / 10}K+`.replace('.0', '') : `${value}+`;
                    if (progress < 1) requestAnimationFrame(animate);
                    else counter.textContent = target >= 1000 ? `${target / 1000}0K+`.replace('.0', '') : `${target}+`;
                }

                requestAnimationFrame(animate);
                counterObserver.unobserve(counter);
            });
        }, { threshold: 0.5 });

        counters.forEach((counter) => counterObserver.observe(counter));
    }

    // ---------------------------------------------------------
    // Destination rendering + favorites + details
    // ---------------------------------------------------------
    function isFavorite(id) {
        return state.favorites.includes(id);
    }

    function createDestinationCard(destination) {
        return `
      <article class="destination-card reveal">
        <button class="favorite-btn ${isFavorite(destination.id) ? 'active' : ''}" data-favorite="${destination.id}" aria-label="Toggle favorite">
         <i class="fa-solid fa-heart"></i>
        </button>
        <div class="card-image">
          <img loading="lazy" src="${destination.image}" alt="${destination.name}" />
        </div>
        <div class="card-body">
          <div class="card-top-row">
            <div>
              <h3>${destination.name}</h3>
              <div class="rating"><i class="fa-solid fa-star"></i> ${destination.rating}</div>
            </div>
           <div class="price-tag">${currency(destination.price)}</div>
          </div>
          <p class="card-description">${destination.description}</p>
          <div class="destination-meta">
            <span class="duration-chip"><i class="fa-regular fa-clock"></i> ${destination.duration}</span>
            <span class="weather"><i class="fa-solid fa-cloud-sun"></i> ${destination.weather}</span>
          </div>
          <div class="destination-actions">
            <button class="btn btn-secondary ripple" data-details="${destination.id}">View Details</button>
            <button class="btn btn-primary ripple" data-scroll-planner>Plan Trip</button>
          </div>
        </div>
      </article>
    `;
    }

    function renderDestinations() {
        const searchTerm = destinationSearch.value.trim().toLowerCase();
        const budget = budgetFilter.value;
        const rating = ratingFilter.value;
        const continent = continentFilter.value;
        const tripType = tripTypeFilter.value;
        const sort = sortFilter.value;

        let filtered = destinations.filter((destination) => {
            const matchesSearch = destination.name.toLowerCase().includes(searchTerm) || destination.description.toLowerCase().includes(searchTerm);
            const matchesBudget = budget === 'all' || destination.budget === budget;
            const matchesRating = rating === 'all' || destination.rating >= Number(rating);
            const matchesContinent = continent === 'all' || destination.continent === continent;
            const matchesTripType = tripType === 'all' || destination.tripType === tripType;
            return matchesSearch && matchesBudget && matchesRating && matchesContinent && matchesTripType;
        });

        filtered = filtered.sort((a, b) => {
            if (sort === 'priceAsc') return a.price - b.price;
            if (sort === 'priceDesc') return b.price - a.price;
            if (sort === 'ratingDesc') return b.rating - a.rating;
            return b.popularity - a.popularity;
        });

        if (!filtered.length) {
            destinationsGrid.innerHTML = `
        <div class="empty-state">
          <i class="fa-solid fa-earth-americas"></i>
          <h3>No matching destinations</h3>
          <p>Try adjusting your filters or searching for a different destination style.</p>
        </div>
      `;
            return;
        }

        destinationsGrid.innerHTML = filtered.map(createDestinationCard).join('');
        reobserveReveals();
    }

    function renderFavorites() {
        const favoriteDestinations = destinations.filter((destination) => isFavorite(destination.id));
        if (!favoriteDestinations.length) {
            favoritesGrid.innerHTML = `
        <div class="empty-state">
          <i class="fa-regular fa-heart"></i>
          <h3>No favorites saved yet</h3>
          <p>Tap the heart icon on any destination to build your private luxury shortlist.</p>
        </div>
      `;
            return;
        }

        favoritesGrid.innerHTML = favoriteDestinations.map((destination) => `
      <article class="favorite-card reveal">
        <div class="favorite-image">
          <img loading="lazy" src="${destination.image}" alt="${destination.name}" />
        </div>
        <div class="favorite-body">
          <div class="favorite-top">
            <div>
              <h3>${destination.name}</h3>
              <div class="rating"><i class="fa-solid fa-star"></i> ${destination.rating}</div>
            </div>
           <div class="price-tag">${currency(destination.price)}</div>
          </div>
          <p>${destination.description}</p>
          <div class="favorite-meta">
            <span class="duration-chip"><i class="fa-regular fa-clock"></i> ${destination.duration}</span>
            <span class="weather"><i class="fa-solid fa-cloud-sun"></i> ${destination.weather}</span>
          </div>
          <div class="favorite-actions">
            <button class="btn btn-secondary ripple" data-details="${destination.id}">View Details</button>
            <button class="btn btn-primary ripple" data-remove-favorite="${destination.id}">Remove Favorite</button>
          </div>
        </div>
      </article>
    `).join('');
        reobserveReveals();
    }

    function updateFavoriteStorage() {
        saveToStorage(STORAGE_KEYS.favorites, state.favorites);
        renderDestinations();
        renderFavorites();
    }

    function toggleFavorite(id) {
        const numericId = Number(id);
        if (isFavorite(numericId)) {
            state.favorites = state.favorites.filter((favId) => favId !== numericId);
            showToast('Destination removed from favorites.', 'warning');
        } else {
            state.favorites.push(numericId);
            showToast('Destination saved to favorites.', 'success');
        }
        updateFavoriteStorage();
    }

    function openDestinationDetails(id) {
        const destination = destinations.find((item) => item.id === Number(id));
        if (!destination) return;
        state.currentDestinationId = destination.id;

        detailsModalContent.innerHTML = `
      <div class="details-modal-layout">
        <div class="detail-hero">
          <div class="detail-gallery">
            <div class="detail-gallery-main">
              <img src="${destination.gallery[0]}" alt="${destination.name} main view" />
            </div>
            <div class="detail-gallery-side">
              <img src="${destination.gallery[1]}" alt="${destination.name} gallery view" />
              <img src="${destination.gallery[2]}" alt="${destination.name} gallery view" />
            </div>
          </div>

          <div class="details-copy">
            <div class="detail-copy-card">
              <span class="eyebrow">Featured Destination</span>
              <h2>${destination.name}</h2>
              <p>${destination.description}</p>
              <div class="detail-stats">
                <span class="detail-stat"><i class="fa-solid fa-star"></i> ${destination.rating} Rating</span>
                <span class="detail-stat"><i class="fa-regular fa-clock"></i> ${destination.duration}</span>
                <span class="detail-stat"><i class="fa-solid fa-cloud-sun"></i> ${destination.weather}</span>
              </div>
            </div>

            <div class="detail-budget">
              <span>Estimated Budget</span>
              <strong>${destination.budgetEstimate}</strong>
            </div>
            <div class="detail-season">
              <span>Best Season to Visit</span>
              <strong>${destination.bestSeason}</strong>
            </div>
            <div class="destination-actions">
              <button class="btn btn-primary ripple" data-open-package-for="${destination.name}">Book This Journey</button>
              <button class="btn btn-secondary ripple" data-close-modal="detailsModal">Close</button>
            </div>
          </div>
        </div>

        <div class="detail-info-panels">
          <div class="detail-list-card">
            <h3>Famous Attractions</h3>
            <div class="attraction-chip-row">
              ${destination.attractions.map((item) => `<span class="attraction-chip">${item}</span>`).join('')}
            </div>
          </div>

          <div class="map-placeholder">
            <i class="fa-solid fa-map-location-dot"></i>
            <div>
              <h3>Map Snapshot</h3>
              <p>${destination.mapLabel}</p>
            </div>
          </div>

          <div class="detail-tips">
            <h3>Travel Tips</h3>
            <div class="tip-list">
              ${destination.tips.map((tip) => `<span class="tip-item">${tip}</span>`).join('')}
            </div>
          </div>
        </div>
      </div>
    `;

        openModal(detailsModal);
    }

    // ---------------------------------------------------------
    // Packages + booking flow
    // ---------------------------------------------------------
    function renderPackages() {
        packagesGrid.innerHTML = packages.map((pkg) => `
      <article class="package-card reveal">
        <span class="package-badge">${pkg.badge}</span>
        <div class="package-image">
          <img loading="lazy" src="${pkg.image}" alt="${pkg.title}" />
        </div>
        <div class="package-body">
          <h3>${pkg.title}</h3>
          <div class="package-meta">
            <span class="package-pill"><i class="fa-regular fa-clock"></i> ${pkg.duration}</span>
            <div class="package-price"><strong>${currency(pkg.price)}</strong></div>
          </div>
          <ul class="package-list">
            ${pkg.services.map((service) => `<li><i class="fa-solid fa-check"></i><span>${service}</span></li>`).join('')}
          </ul>
          <div class="package-actions">
            <button class="btn btn-primary ripple" data-book-package="${pkg.id}">Book Now</button>
            <button class="btn btn-secondary ripple" data-view-plan="${pkg.id}">View Plan</button>
          </div>
        </div>
      </article>
    `).join('');
        reobserveReveals();
    }

    function getPackageById(id) {
        return packages.find((pkg) => pkg.id === id);
    }

    function updateBookingSummary() {
        const pkg = getPackageById(bookingPackageId.value);
        if (!pkg) {
            bookingSummaryContent.innerHTML = '<p>Select a package to see your live summary.</p>';
            return;
        }

        const travelers = Math.max(1, Number(travelerCount.value) || 1);
        const roomMultiplier = Number(roomType.value);
        const transferCost = Number(transferOption.value);
        const base = pkg.price * travelers;
        const suiteAdjustment = base * (roomMultiplier - 1);
        const serviceFee = Math.round(base * 0.08);
        const total = base + suiteAdjustment + transferCost + serviceFee;
        state.bookingBasePrice = total;

        bookingSummaryContent.innerHTML = `
      <div class="summary-row"><span>Package</span><strong>${pkg.title}</strong></div>
      <div class="summary-row"><span>Destination</span><strong>${pkg.destination}</strong></div>
      <div class="summary-row"><span>Travelers</span><strong>${travelers}</strong></div>
      <div class="summary-row"><span>Base Package</span><strong>${currency(base)}</strong></div>
      <div class="summary-row"><span>Suite Upgrade</span><strong>${currency(suiteAdjustment)}</strong></div>
      <div class="summary-row"><span>Transfer</span><strong>${currency(transferCost)}</strong></div>
      <div class="summary-row"><span>Premium Fee</span><strong>${currency(serviceFee)}</strong></div>
      <div class="summary-row total"><span>Total</span><strong>${currency(total)}</strong></div>
    `;
    }

    function openBookingModal(packageId) {
        const pkg = getPackageById(packageId);
        if (!pkg) return;
        state.currentPackageId = pkg.id;
        bookingPackageId.value = pkg.id;
        bookingForm.reset();
        travelerCount.value = 2;
        roomType.value = '1';
        transferOption.value = '0';
        updateBookingSummary();
        openModal(bookingModal);
    }

    function bindBookingControls() {
        [travelerCount, roomType, transferOption].forEach((el) => {
            el.addEventListener('input', updateBookingSummary);
            el.addEventListener('change', updateBookingSummary);
        });

        decreaseTravelers.addEventListener('click', () => {
            travelerCount.value = Math.max(1, Number(travelerCount.value) - 1);
            updateBookingSummary();
        });

        increaseTravelers.addEventListener('click', () => {
            travelerCount.value = Math.min(12, Number(travelerCount.value) + 1);
            updateBookingSummary();
        });

        bookingForm.addEventListener('submit', (event) => {
            event.preventDefault();
            const name = document.getElementById('bookingName').value.trim();
            const email = document.getElementById('bookingEmail').value.trim();
            const date = bookingDate.value;
            if (name.length < 3) {
                showToast('Please enter a valid full name.', 'error');
                return;
            }
            if (!isEmailValid(email)) {
                showToast('Please enter a valid email address.', 'error');
                return;
            }
            if (!date) {
                showToast('Please choose your travel date.', 'error');
                return;
            }
            showToast('Booking confirmed successfully. Your concierge request is ready.', 'success');
            closeModal(bookingModal);
            bookingForm.reset();
        });
    }

    // ---------------------------------------------------------
    // Planner system
    // ---------------------------------------------------------
    function loadPlanner() {
        tripNotes.value = localStorage.getItem(STORAGE_KEYS.plannerNotes) || '';

        const savedDates = JSON.parse(localStorage.getItem(STORAGE_KEYS.plannerDates)) || { start: '', end: '' };
        startDate.value = savedDates.start || '';
        endDate.value = savedDates.end || '';

        const budget = JSON.parse(localStorage.getItem(STORAGE_KEYS.plannerBudget)) || { flight: '', stay: '', food: '', activities: '' };
        budgetFlight.value = budget.flight;
        budgetStay.value = budget.stay;
        budgetFood.value = budget.food;
        budgetActivities.value = budget.activities;

        renderChecklist();
        updateBudgetTotal();
        updatePlannerProgress();
    }

    function getChecklist() {
        return JSON.parse(localStorage.getItem(STORAGE_KEYS.plannerChecklist)) || [];
    }

    function saveChecklist(items) {
        saveToStorage(STORAGE_KEYS.plannerChecklist, items);
        renderChecklist();
        updatePlannerProgress();
    }

    function renderChecklist() {
        const items = getChecklist();
        plannerChecklistCount.textContent = items.length;

        if (!items.length) {
            checklistItems.innerHTML = `
        <li>
          <div class="task-left">
            <i class="fa-solid fa-suitcase-rolling"></i>
            <span>Add your first checklist item</span>
          </div>
        </li>
      `;
            return;
        }

        checklistItems.innerHTML = items.map((item) => `
      <li class="${item.completed ? 'completed' : ''}">
        <div class="task-left">
          <input type="checkbox" data-check-id="${item.id}" ${item.completed ? 'checked' : ''} />
          <span>${item.text}</span>
        </div>
        <button class="icon-btn" data-delete-check="${item.id}" aria-label="Delete checklist item">
          <i class="fa-solid fa-trash"></i>
        </button>
      </li>
    `).join('');
    }

    function updateBudgetTotal() {
        const total = [budgetFlight, budgetStay, budgetFood, budgetActivities]
            .reduce((sum, input) => sum + (Number(input.value) || 0), 0);
        budgetTotal.textContent = currency(total);
    }

    function saveBudget() {
        const budget = {
            flight: budgetFlight.value,
            stay: budgetStay.value,
            food: budgetFood.value,
            activities: budgetActivities.value,
        };
        saveToStorage(STORAGE_KEYS.plannerBudget, budget);
        updateBudgetTotal();
        updatePlannerProgress();
        showToast('Budget planner updated.', 'success');
    }

    function saveDates() {
        if (startDate.value && endDate.value && startDate.value > endDate.value) {
            showToast('End date must be after the start date.', 'error');
            return;
        }
        saveToStorage(STORAGE_KEYS.plannerDates, { start: startDate.value, end: endDate.value });
        updatePlannerProgress();
        showToast('Travel dates saved.', 'success');
    }

    function saveNotes() {
        localStorage.setItem(STORAGE_KEYS.plannerNotes, tripNotes.value.trim());
        updatePlannerProgress();
        showToast('Trip notes saved securely in your planner.', 'success');
    }

    function calculateTravelDays() {
        if (!startDate.value || !endDate.value) return 0;
        const diff = new Date(endDate.value) - new Date(startDate.value);
        return diff >= 0 ? Math.floor(diff / (1000 * 60 * 60 * 24)) + 1 : 0;
    }

    function updatePlannerProgress() {
        const checklist = getChecklist();
        const completedChecklist = checklist.filter((item) => item.completed).length;
        const noteReady = tripNotes.value.trim().length > 0 ? 1 : 0;
        const datesReady = startDate.value && endDate.value ? 1 : 0;
        const budgetReady = [budgetFlight, budgetStay, budgetFood, budgetActivities].some((input) => Number(input.value) > 0) ? 1 : 0;
        const checklistReady = checklist.length ? completedChecklist / checklist.length : 0;

        const progress = Math.round((noteReady * 25) + (datesReady * 25) + (budgetReady * 20) + (checklistReady * 30));
        progressValue.textContent = `${progress}%`;
        progressBarFill.style.width = `${progress}%`;
        plannerNotesStatus.textContent = noteReady ? 'Yes' : 'No';
        plannerDaysCount.textContent = calculateTravelDays();

        if (progress < 35) progressHint.textContent = 'Start adding notes, dates, and checklist details to grow your itinerary.';
        else if (progress < 75) progressHint.textContent = 'Great progress. Your trip details are taking shape beautifully.';
        else progressHint.textContent = 'Excellent. Your travel plan is nearly concierge-ready.';
    }

    function bindPlannerEvents() {
        saveNotesBtn.addEventListener('click', saveNotes);
        saveDatesBtn.addEventListener('click', saveDates);
        saveBudgetBtn.addEventListener('click', saveBudget);

        addChecklistBtn.addEventListener('click', () => {
            const text = checklistInput.value.trim();
            if (!text) {
                showToast('Add a checklist item before saving.', 'warning');
                return;
            }
            const items = getChecklist();
            items.push({ id: Date.now(), text, completed: false });
            saveChecklist(items);
            checklistInput.value = '';
            showToast('Checklist item added.', 'success');
        });

        checklistInput.addEventListener('keydown', (event) => {
            if (event.key === 'Enter') {
                event.preventDefault();
                addChecklistBtn.click();
            }
        });

        checklistItems.addEventListener('change', (event) => {
            const checkId = event.target.dataset.checkId;
            if (!checkId) return;
            const items = getChecklist().map((item) => item.id === Number(checkId)
                ? { ...item, completed: event.target.checked }
                : item);
            saveChecklist(items);
        });

        checklistItems.addEventListener('click', (event) => {
            const deleteBtn = event.target.closest('[data-delete-check]');
            if (!deleteBtn) return;
            const id = Number(deleteBtn.dataset.deleteCheck);
            const items = getChecklist().filter((item) => item.id !== id);
            saveChecklist(items);
            showToast('Checklist item removed.', 'warning');
        });

        removeCompletedBtn.addEventListener('click', () => {
            const activeItems = getChecklist().filter((item) => !item.completed);
            saveChecklist(activeItems);
            showToast('Completed checklist items removed.', 'success');
        });

        [tripNotes, startDate, endDate, budgetFlight, budgetStay, budgetFood, budgetActivities].forEach((input) => {
            input.addEventListener('input', () => {
                updateBudgetTotal();
                updatePlannerProgress();
            });
        });
    }

    // ---------------------------------------------------------
    // Testimonials carousel
    // ---------------------------------------------------------
    function renderTestimonials() {
        testimonialTrack.innerHTML = testimonials.map((item) => `
      <article class="testimonial-card">
        <div class="testimonial-head">
          <div class="review-avatar">
            <img loading="lazy" src="${item.image}" alt="${item.name}" />
          </div>
          <div>
            <h3>${item.name}</h3>
            <p>${item.role}</p>
            <div class="review-stars">${'<i class="fa-solid fa-star"></i>'.repeat(item.rating)}</div>
          </div>
        </div>
        <p>${item.review}</p>
      </article>
    `).join('');

        testimonialDots.innerHTML = testimonials.map((_, index) => `
      <button class="${index === 0 ? 'active' : ''}" data-dot="${index}" aria-label="Go to testimonial ${index + 1}"></button>
    `).join('');
    }

    function goToTestimonial(index) {
        state.testimonialIndex = index;
        testimonialTrack.style.transform = `translateX(-${index * 100}%)`;
        [...testimonialDots.children].forEach((dot, dotIndex) => dot.classList.toggle('active', dotIndex === index));
    }

    function initTestimonials() {
        renderTestimonials();
        testimonialDots.addEventListener('click', (event) => {
            const dot = event.target.closest('[data-dot]');
            if (!dot) return;
            goToTestimonial(Number(dot.dataset.dot));
        });

        setInterval(() => {
            const next = (state.testimonialIndex + 1) % testimonials.length;
            goToTestimonial(next);
        }, 4500);
    }

    // ---------------------------------------------------------
    // Newsletter + contact
    // ---------------------------------------------------------
    function subscribeEmail(email) {
        const list = JSON.parse(localStorage.getItem(STORAGE_KEYS.newsletter)) || [];
        if (list.includes(email)) {
            showToast('This email is already subscribed.', 'warning');
            return;
        }
        list.push(email);
        saveToStorage(STORAGE_KEYS.newsletter, list);
        showToast('Subscribed successfully to Travique updates.', 'success');
    }

    function bindForms() {
        newsletterForm.addEventListener('submit', (event) => {
            event.preventDefault();
            const email = newsletterEmail.value.trim();
            if (!isEmailValid(email)) {
                showToast('Please enter a valid newsletter email.', 'error');
                return;
            }
            subscribeEmail(email);
            newsletterEmail.value = '';
        });

        footerNewsletterForm.addEventListener('submit', (event) => {
            event.preventDefault();
            const email = footerNewsletterEmail.value.trim();
            if (!isEmailValid(email)) {
                showToast('Enter a valid email for the footer newsletter.', 'error');
                return;
            }
            subscribeEmail(email);
            footerNewsletterEmail.value = '';
        });

        contactForm.addEventListener('submit', (event) => {
            event.preventDefault();
            const name = document.getElementById('contactName').value.trim();
            const email = document.getElementById('contactEmail').value.trim();
            const destination = document.getElementById('contactDestination').value;
            const budget = document.getElementById('contactBudget').value;
            const message = document.getElementById('contactMessage').value.trim();

            if (name.length < 3) return showToast('Please enter your full name.', 'error');
            if (!isEmailValid(email)) return showToast('Please enter a valid email address.', 'error');
            if (!destination) return showToast('Please choose a destination interest.', 'error');
            if (!budget) return showToast('Please select your approximate budget.', 'error');
            if (message.length < 10) return showToast('Please add a few more trip details.', 'error');

            const leads = JSON.parse(localStorage.getItem(STORAGE_KEYS.contactLeads)) || [];
            leads.push({ name, email, destination, budget, message, createdAt: new Date().toISOString() });
            saveToStorage(STORAGE_KEYS.contactLeads, leads);
            contactForm.reset();
            showToast('Inquiry sent successfully. Our team will contact you soon.', 'success');
        });
    }

    // ---------------------------------------------------------
    // Hero search + filters
    // ---------------------------------------------------------
    function bindSearchAndFilters() {
        [destinationSearch, budgetFilter, ratingFilter, continentFilter, tripTypeFilter, sortFilter]
            .forEach((el) => el.addEventListener('input', renderDestinations));

        heroSearchBtn.addEventListener('click', () => {
            destinationSearch.value = heroSearchInput.value;
            renderDestinations();
            document.querySelector('#destinations').scrollIntoView({ behavior: 'smooth' });
        });

        heroSearchInput.addEventListener('keydown', (event) => {
            if (event.key === 'Enter') heroSearchBtn.click();
        });

        document.querySelectorAll('.tag-pill').forEach((button) => {
            button.addEventListener('click', () => {
                heroSearchInput.value = button.textContent.trim();
                heroSearchBtn.click();
            });
        });
    }

    // ---------------------------------------------------------
    // Ripple effects and dynamic delegation
    // ---------------------------------------------------------
    function initRipple() {
        document.addEventListener('click', (event) => {
            const button = event.target.closest('.ripple');
            if (!button) return;
            const wave = document.createElement('span');
            const rect = button.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            wave.className = 'ripple-wave';
            wave.style.width = `${size}px`;
            wave.style.height = `${size}px`;
            wave.style.left = `${event.clientX - rect.left - size / 2}px`;
            wave.style.top = `${event.clientY - rect.top - size / 2}px`;
            button.appendChild(wave);
            setTimeout(() => wave.remove(), 700);
        });
    }

    function bindGlobalEvents() {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navLinks.classList.toggle('open');
        });

        backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

        window.addEventListener('scroll', updateScrollEffects);
        window.addEventListener('resize', generateParticles);

        document.addEventListener('click', (event) => {
            const closeBtn = event.target.closest('[data-close-modal]');
            if (closeBtn) {
                const modalId = closeBtn.dataset.closeModal;
                closeModal(document.getElementById(modalId));
            }

            if (event.target === detailsModal) closeModal(detailsModal);
            if (event.target === bookingModal) closeModal(bookingModal);

            const favoriteBtn = event.target.closest('[data-favorite]');
            if (favoriteBtn) toggleFavorite(favoriteBtn.dataset.favorite);

            const removeFavoriteBtn = event.target.closest('[data-remove-favorite]');
            if (removeFavoriteBtn) toggleFavorite(removeFavoriteBtn.dataset.removeFavorite);

            const detailsBtn = event.target.closest('[data-details]');
            if (detailsBtn) openDestinationDetails(detailsBtn.dataset.details);

            const bookBtn = event.target.closest('[data-book-package]');
            if (bookBtn) openBookingModal(bookBtn.dataset.bookPackage);

            const viewPlanBtn = event.target.closest('[data-view-plan]');
            if (viewPlanBtn) {
                const pkg = getPackageById(viewPlanBtn.dataset.viewPlan);
                if (pkg) showToast(pkg.plan, 'success');
            }

            const openFromDestination = event.target.closest('[data-open-package-for]');
            if (openFromDestination) {
                const match = packages.find((pkg) => pkg.destination === openFromDestination.dataset.openPackageFor) || packages[0];
                closeModal(detailsModal);
                openBookingModal(match.id);
            }

            const planTripBtn = event.target.closest('[data-scroll-planner]');
            if (planTripBtn) {
                document.querySelector('#planner').scrollIntoView({ behavior: 'smooth' });
            }
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') {
                closeModal(detailsModal);
                closeModal(bookingModal);
            }
        });
    }

    function reobserveReveals() {
        document.querySelectorAll('.reveal').forEach((el) => {
            if (!el.classList.contains('revealed')) {
                const observer = new IntersectionObserver((entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add('revealed');
                            observer.unobserve(entry.target);
                        }
                    });
                }, { threshold: 0.16 });
                observer.observe(el);
            }
        });
    }

    // ---------------------------------------------------------
    // Init sequence
    // ---------------------------------------------------------
    createSkeletonCards();
    setTodayMinDate();
    initLoader();
    initTheme();
    generateParticles();
    initTypingText();
    initSmoothScrollAndNav();
    initRevealAnimations();
    initRipple();
    bindGlobalEvents();
    bindSearchAndFilters();
    bindBookingControls();
    bindPlannerEvents();
    bindForms();
    initTestimonials();
    loadPlanner();
    updateScrollEffects();
    initCounters();

    const currencySelector = document.getElementById("currencySelector");

    currencySelector.addEventListener("change", () => {
        state.currency = currencySelector.value;

        renderDestinations();
        renderPackages();
        renderFavorites();

        updateBookingSummary();
        updateBudgetTotal();
    });

    setTimeout(() => {
        renderDestinations();
        renderFavorites();
        renderPackages();
    }, 900);
});


