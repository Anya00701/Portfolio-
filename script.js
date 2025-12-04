document.addEventListener('DOMContentLoaded', function() {
    // Theme Toggle
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    const icon = themeToggle.querySelector('i');
    
    // Check for saved theme preference or use preferred color scheme
    const savedTheme = localStorage.getItem('theme') || 
                      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    
    // Apply the saved theme
    if (savedTheme === 'dark') {
        body.classList.add('dark-theme');
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    }
    
    // Toggle theme on button click
    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-theme');
        
        // Update icon and save preference
        if (body.classList.contains('dark-theme')) {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
            localStorage.setItem('theme', 'dark');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
            localStorage.setItem('theme', 'light');
        }
    });
    
    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
        
        // Close menu when clicking on a link
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 70, // Adjust for fixed header
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Language switcher
    const langButtons = document.querySelectorAll('.lang-btn');
    
    langButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            langButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            // Get selected language
            const lang = this.getAttribute('data-lang');
            changeLanguage(lang);
        });
    });
    
    // Language translations
    const translations = {
        'en': {
            'home': 'Home',
            'about': 'About',
            'portfolio': 'Portfolio',
            'contact': 'Contact',
            'heroTitle': 'Hi, I\'m Sabrina',
            'heroSubtitle': 'Graphic Designer, UX/UI & 1C Developer',
            'viewWork': 'View My Work',
            'aboutTitle': 'About Me',
            'portfolioTitle': 'My Works'
        },
        'ru': {
            'home': 'Главная',
            'about': 'Обо мне',
            'portfolio': 'Портфолио',
            'contact': 'Контакты',
            'heroTitle': 'Привет, я Сабрина',
            'heroSubtitle': 'Графический дизайнер, UX/UI и 1C разработчик',
            'viewWork': 'Мои работы',
            'aboutTitle': 'Обо мне',
            'portfolioTitle': 'Мои работы'
        },
        'tj': {
            'home': 'Асосӣ',
            'about': 'Дар бораи ман',
            'portfolio': 'Портфолио',
            'contact': 'Тамос',
            'heroTitle': 'Салом, ман Сабрина',
            'heroSubtitle': 'Дизайнери графӣ, UX/UI ва барномасози 1С',
            'viewWork': 'Корҳои ман',
            'aboutTitle': 'Дар бораи ман',
            'portfolioTitle': 'Корҳо'
        }
    };
    
    // Change language function
    function changeLanguage(lang) {
        // Update all elements with data-i18n attribute
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            if (translations[lang] && translations[lang][key]) {
                element.textContent = translations[lang][key];
            }
        });
        
        // Save language preference
        localStorage.setItem('language', lang);
    }
    
    // Check for saved language preference
    const savedLang = localStorage.getItem('language') || 'ru';
    const defaultLangBtn = document.querySelector(`.lang-btn[data-lang="${savedLang}"]`);
    if (defaultLangBtn) {
        defaultLangBtn.click();
    }
    
    // Add animation on scroll
    const animateOnScroll = () => {
        const elements = document.querySelectorAll('.about-section, .skill-category, .job, .course-item, .portfolio-item, .contact-item');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.3;
            
            if (elementPosition < screenPosition) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };
    
    // Set initial styles for animation
    document.querySelectorAll('.about-section, .skill-category, .job, .course-item, .portfolio-item, .contact-item').forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
    
    // Run animation on load and scroll
    window.addEventListener('load', animateOnScroll);
    window.addEventListener('scroll', animateOnScroll);
    
    // Parallax effect for spider
    const spider = document.querySelector('.parallax-spider');
    
    if (spider) {
        document.addEventListener('mousemove', (e) => {
            const x = (window.innerWidth - e.pageX) / 50;
            const y = (window.innerHeight - e.pageY) / 50;
            spider.style.transform = `translate(${x}px, ${y}px) scale(0.8)`;
        });
    }
});

// Load portfolio items dynamically
function loadPortfolioItems() {
    const portfolioGrid = document.getElementById('portfolio-grid');
    
    if (!portfolioGrid) return;
    
    const portfolioItems = [
        {
            title: 'Project 1',
            description: 'Web Design & Development',
            image: 'https://via.placeholder.com/600x400/6c63ff/ffffff?text=Project+1',
            tags: ['Web', 'Design', 'Development']
        },
        {
            title: 'Project 2',
            description: 'Mobile App UI/UX',
            image: 'https://via.placeholder.com/600x400/4a45b1/ffffff?text=Project+2',
            tags: ['Mobile', 'UI/UX', 'App']
        },
        {
            title: 'Project 3',
            description: 'Brand Identity',
            image: 'https://via.placeholder.com/600x400/3f3d56/ffffff?text=Project+3',
            tags: ['Branding', 'Logo', 'Identity']
        },
        {
            title: 'Project 4',
            description: 'E-commerce Website',
            image: 'https://via.placeholder.com/600x400/6c63ff/ffffff?text=Project+4',
            tags: ['E-commerce', 'Web', 'Development']
        },
        {
            title: 'Project 5',
            description: 'Mobile App Design',
            image: 'https://via.placeholder.com/600x400/4a45b1/ffffff?text=Project+5',
            tags: ['Mobile', 'UI/UX', 'Design']
        },
        {
            title: 'Project 6',
            description: 'Social Media Graphics',
            image: 'https://via.placeholder.com/600x400/3f3d56/ffffff?text=Project+6',
            tags: ['Social Media', 'Graphics', 'Design']
        }
    ];
    
    // Clear any existing content
    portfolioGrid.innerHTML = '';
    
    // Add portfolio items
    portfolioItems.forEach((item, index) => {
        const portfolioItem = document.createElement('div');
        portfolioItem.className = 'portfolio-item';
        
        const tagsHtml = item.tags.map(tag => `<span>${tag}</span>`).join('');
        
        portfolioItem.innerHTML = `
            <div class="portfolio-item-inner">
                <div class="portfolio-item-front">
                    <img src="${item.image}" alt="${item.title}" class="portfolio-image">
                </div>
                <div class="portfolio-item-back">
                    <h3>${item.title}</h3>
                    <p>${item.description}</p>
                    <div class="portfolio-tags">
                        ${tagsHtml}
                    </div>
                </div>
            </div>
        `;
        
        portfolioGrid.appendChild(portfolioItem);
    });
}

// Call the function to load portfolio items
loadPortfolioItems();
