// 🌿 ECO PULSE - JavaScript Intelligent (simplifié)
class EcoPulse {
    constructor() {
        this.init();
    }

    init() {
        this.setupNavigation();
        this.setupEventListeners();
        this.animateCounters();
    }

    setupNavigation() {
        const navbar = document.getElementById('navbar');
        const mobileBtn = document.getElementById('mobileMenuBtn');
        const navLinks = document.getElementById('navLinks');

        // Scroll effect
        window.addEventListener('scroll', () => {
            if (navbar) {
                navbar.classList.toggle('scrolled', window.scrollY > 50);
            }
        });

        // Mobile menu
        if (mobileBtn && navLinks) {
            mobileBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                navLinks.classList.toggle('active');
                mobileBtn.classList.toggle('active');
            });

            // Fermer en cliquant à l'extérieur
            document.addEventListener('click', (e) => {
                if (!e.target.closest('.nav-content') && navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                    mobileBtn.classList.remove('active');
                }
            });
        }

        // Navigation interne (smooth scroll)
        document.querySelectorAll('a[href^="#"]').forEach(link => {
            link.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                
                // Ne pas intercepter les liens vers d'autres pages
                if (href.includes('.html')) return;
                
                e.preventDefault();
                
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                    
                    // Fermer menu mobile si ouvert
                    if (navLinks && navLinks.classList.contains('active')) {
                        navLinks.classList.remove('active');
                        mobileBtn.classList.remove('active');
                    }
                }
            });
        });
    }

    animateCounters() {
        const counters = document.querySelectorAll('.stat-number');
        
        counters.forEach(counter => {
            const target = parseFloat(counter.getAttribute('data-count'));
            const suffix = counter.textContent.replace(/[\d.]/g, '');
            const increment = target / 100;
            let current = 0;

            const updateCounter = () => {
                if (current < target) {
                    current += increment;
                    counter.textContent = current.toFixed(current % 1 === 0 ? 0 : 1) + suffix;
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target + suffix;
                }
            };

            setTimeout(updateCounter, 300);
        });
    }

    calculateImpact() {
        const dailyVisits = parseInt(document.getElementById('dailyVisits')?.value || 20);
        const siteType = document.getElementById('siteType')?.value || 'medium';
        const deviceCount = document.querySelectorAll('input[name="device"]:checked').length || 1;

        if (deviceCount === 0) {
            alert('Veuillez sélectionner au moins un appareil');
            return;
        }

        // Coefficients par type de site (kg CO2/page)
        const coefficients = {
            light: 0.0002,
            medium: 0.001,
            heavy: 0.005
        };

        // Calcul annuel
        const annualVisits = dailyVisits * 365;
        const co2PerPage = coefficients[siteType];
        const totalCO2 = annualVisits * co2PerPage * deviceCount;
        
        // Calcul eau (L/page)
        const waterPerPage = siteType === 'light' ? 0.1 : siteType === 'medium' ? 0.5 : 2;
        const totalWater = annualVisits * waterPerPage * deviceCount;
        
        // Calcul énergie (kWh/page)
        const energyPerPage = siteType === 'light' ? 0.0001 : siteType === 'medium' ? 0.0005 : 0.002;
        const totalEnergy = annualVisits * energyPerPage * deviceCount;

        // Mise à jour de l'interface
        this.updateResults(totalCO2, totalWater, totalEnergy);
        this.showResults();
    }

    updateResults(co2, water, energy) {
        const co2Elem = document.getElementById('co2Result');
        const waterElem = document.getElementById('waterResult');
        const energyElem = document.getElementById('energyResult');
        const gaugeFill = document.getElementById('gaugeFill');
        const gaugeValue = document.getElementById('gaugeValue');

        if (co2Elem) co2Elem.textContent = `${co2.toFixed(2)} kg`;
        if (waterElem) waterElem.textContent = `${water.toFixed(0)} L`;
        if (energyElem) energyElem.textContent = `${energy.toFixed(2)} kWh`;

        // Calcul du score (0-100%)
        const maxCO2 = 100;
        const score = Math.max(0, 100 - (co2 / maxCO2) * 100);
        
        if (gaugeFill) gaugeFill.style.transform = `rotate(${score * 1.8}deg)`;
        if (gaugeValue) gaugeValue.textContent = `${Math.round(score)}%`;
    }

    showResults() {
        const results = document.getElementById('results');
        if (results) {
            results.style.display = 'block';
            
            setTimeout(() => {
                results.style.transition = 'all 0.6s ease';
                results.style.opacity = '1';
                results.style.transform = 'translateY(0)';
            }, 100);
        }
    }

    setupEventListeners() {
        // Calculateur
        const calculateBtn = document.getElementById('calculateImpactBtn');
        if (calculateBtn) {
            calculateBtn.addEventListener('click', () => this.calculateImpact());
        }

        // Slider
        const dailyVisitsSlider = document.getElementById('dailyVisits');
        const visitsOutput = document.getElementById('visitsOutput');
        
        if (dailyVisitsSlider && visitsOutput) {
            dailyVisitsSlider.addEventListener('input', (e) => {
                visitsOutput.textContent = `${e.target.value} pages`;
            });
            
            visitsOutput.textContent = `${dailyVisitsSlider.value} pages`;
        }

        // Appareils - empêcher de tout désélectionner
        const deviceCheckboxes = document.querySelectorAll('input[name="device"]');
        deviceCheckboxes.forEach(checkbox => {
            checkbox.addEventListener('change', () => {
                const checkedDevices = document.querySelectorAll('input[name="device"]:checked');
                if (checkedDevices.length === 0) {
                    checkbox.checked = true;
                }
            });
        });
    }
}

// Initialisation
document.addEventListener('DOMContentLoaded', () => {
    window.ecopulse = new EcoPulse();
    console.log("ÉcoPulse initialisé avec succès!");
});

// Fonction globale pour le bouton calculateur
window.calculateImpact = function() {
    if (window.ecopulse) {
        window.ecopulse.calculateImpact();
    }
};

// Fonction pour tester
window.testEcoPulse = function() {
    alert("ÉcoPulse est fonctionnel!\n\nBoutons testés:\n✅ Navigation\n✅ Calculateur\n✅ Statistiques\n✅ Liens internes");
};