// ========== CONFIGURATION DES MODULES ==========
const modules = [
    { id: "cybersecurite", title: "Cybersécurité", description: "Menaces, mécanismes, VPN, sécurité applicative", icon: "fas fa-shield-halved", color: "#38bdf8", path: "./modules/cybersécurité/index.html", category: "Réseau & Sécurité", active: true },
    { id: "reseau", title: "Réseau Informatique", description: "OSI, TCP/IP, routage, adressage IP", icon: "fas fa-network-wired", color: "#a78bfa", path: "./modules/réseau informatique/index.html", category: "Réseau & Sécurité", active: true },
    { id: "cryptographie", title: "Cryptographie", description: "Chiffrement symétrique, asymétrique, hachage", icon: "fas fa-lock", color: "#22c55e", path: "./modules/cryptographie/index.html", category: "Réseau & Sécurité", active: true },
    { id: "java", title: "Java (POO)", description: "Classes, héritage, polymorphisme, collections", icon: "fab fa-java", color: "#f97316", path: "./modules/java/index.html", category: "Développement", active: true },
    { id: "uml", title: "UML", description: "Diagrammes de classes, séquence, cas d'utilisation", icon: "fas fa-project-diagram", color: "#06b6d4", path: "./modules/uml/index.html",category: "Données & Modélisation", active: true },
    { id: "cms", title: "CMS", description: "WordPress, Joomla, Drupal, gestion de contenu", icon: "fas fa-database", color: "#ec4899", path: "./modules/cms/index.html",category: "Autres", active: true },
    { id: "ro", title: "Recherche Opérationnelle", description: "PL, Simplexe, dualité, analyse de sensibilité", icon: "fas fa-chart-line", color: "#10b981", path: "./modules/ro/index.html", category: "Autres", active: true },
    { id: "php", title: "PHP", description: "Formulaires, sessions, PDO, POO en PHP", icon: "fab fa-php", color: "#3b82f6", path: "./modules/php/index.html",category: "Développement", active: true },
    { id: "bd", title: "Bases de Données", description: "Algèbre relationnelle, SQL, MERISE, MCD/MLD", icon: "fas fa-database", color: "#f59e0b", path: "./modules/bd/index.html",category: "Données & Modélisation", active: true },
    { id: "ml", title: "Machine Learning", description: "Régression, classification, clustering, SVM", icon: "fas fa-robot", color: "#8b5cf6", path: "./modules/ml/index.html",category: "IA & Data", active: true },
    { id: "jee", title: "Java Enterprise Edition", description: "Spring, Hibernate, JPA, développement d'applications d'entreprise", icon: "fab fa-java", color: "#f97316", path: "./modules/jee/index.html", category: "Développement", active: true },
    { id: "js", title: "JavaScript", description: "Programmation orientée objet, DOM, API", icon: "fab fa-js", color: "#f59e0b", path: "./modules/js/index.html",category: "Développement", active: true },
    { id: "python1", title: "Python", description: "Algorithmes, structures conditionnelles, boucles, fonctions", icon: "fab fa-python", color: "#4ade80", path: "./modules/python1/index.html", category: "Développement", active: true },
    { id: "python2", title: "Python Avancé", description: "bibliothèques, POO, gestion de fichiers, modules", icon: "fab fa-python", color: "#4ade80", path: "./modules/python2/index.html", category: "Développement", active: true },
    { id: "se1", title: "Système d'Exploitation 1", description: "Linux, Shell, Processus, IPC", icon: "fas fa-terminal", color: "#3b82f6", path: "./modules/se1/index.html",category: "Systèmes", active: true },
    { id: "se2", title: "Système d'Exploitation 2", description: "Processus, Mémoire, Synchronisation, IPC avancé", icon: "fas fa-microchip", color: "#3b82f6", path: "./modules/se2/index.html", category: "Systèmes", active: true },
    { id: "fe", title: "Features Engineering", description: "Techniques de création et sélection de features pour le machine learning", icon: "fas fa-cogs", color: "#5cf67b", path: "./modules/fe/index.html",category: "IA & Data", active: true },
    { id: "pw", title: "Programmation Web 1", description: "HTML5 & CSS3", icon: "fab fa-html5", color: "#f59e0b", path: "./modules/pw/index.html", category: "Développement", active: true },
    { id: "C", title: "Langage C", description: "Syntaxe, pointeurs, gestion de la mémoire, programmation système", icon: "fas fa-code", color: "#ef4444", path: "./C/index.html", category: "Développement", active: true },
    { id: "cpp", title: "Langage C++", description: "Syntaxe, POO, STL, programmation système", icon: "fas fa-code", color: "#ef4444", path: "./modules/cpp/index.html", category: "Développement", active: true },
    { id: "sd", title: "Structure de données", description: "Listes, piles, files, arbres, graphes", icon: "fas fa-database", color: "#10b981", path: "./modules/sd/index.html",category: "Données & Modélisation", active: true },
    { id: "proba", title: "Probabilités", description: "Variables aléatoires, distributions, lois, espérance", icon: "fas fa-chart-bar", color: "#22c55e", path: "./modules/prob/index.html",category: "IA & Data", active: true },
    { id: "ao", title: "Architectures des Ordinateurs", description: "Architecture Von Neumann, RISC vs CISC, microprocesseurs", icon: "fas fa-desktop", color: "#3b82f6", path: "./modules/ao/index.html",category: "Systèmes", active: true }
];

// ========== RENDU DES MODULES ==========
let showAllModules = false;
let selectedCategory = "Tous";
function renderModules(searchTerm = '') {
    const container = document.getElementById('modulesGrid');
    if (!container) return;
    const activeModules = modules.filter(m => m.active);
    document.getElementById('moduleCount').textContent = activeModules.length;
    container.innerHTML = '';

    let filteredModules = activeModules.filter(module => {
        const matchesSearch =
            module.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            module.description.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory =
            selectedCategory === "Tous" ||
            module.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });
    if (!showAllModules) {
        filteredModules = filteredModules.slice(0, 8);
    }
    filteredModules.forEach(module => {
        const card = document.createElement('a');
        card.className = 'module-card';
        card.href = module.path;
        card.innerHTML = `
            <div class="module-icon" style="background: linear-gradient(135deg, ${module.color}20, ${module.color}10);">
                <i class="${module.icon}" style="color: ${module.color};"></i>
            </div>
            <div class="module-info">
                <div class="module-title">
                    ${module.title}
                </div>
                <div class="module-desc">
                    ${module.description}
                </div>
            </div>
            <div class="module-arrow">
                <i class="fas fa-arrow-right" style="color: ${module.color};"></i>
            </div>
        `;
        container.appendChild(card);
    });
    const btn = document.getElementById('toggleModulesBtn');
    if (btn) {
        btn.textContent = showAllModules
            ? 'Réduire'
            : 'Afficher tous les modules';
    }
}

// ========== ANIMATION COMPTEUR MODULES ==========
const animateCounter = () => {
    const element = document.getElementById('moduleCount');
    if (!element) return;
    
    const target = parseInt(element.textContent);
    if (isNaN(target)) return;
    
    let current = 0;
    const increment = target / 50;
    
    const update = () => {
        current += increment;
        if (current < target) {
            element.textContent = Math.floor(current);
            requestAnimationFrame(update);
        } else {
            element.textContent = target;
        }
    };
    update();
};

// ========== DARK/LIGHT MODE ==========
const initTheme = () => {
    const toggle = document.getElementById('themeToggle');
    if (!toggle) return;
    
    const isLightMode = localStorage.getItem('theme') === 'light';
    
    if (isLightMode) {
        document.body.classList.add('light-mode');
        toggle.innerHTML = '<i class="fas fa-sun" style="font-size: 1.2rem; color: #f97316;"></i>';
    }
    
    toggle.addEventListener('click', () => {
        const isLight = document.body.classList.toggle('light-mode');
        localStorage.setItem('theme', isLight ? 'light' : 'dark');
        toggle.innerHTML = isLight 
            ? '<i class="fas fa-sun" style="font-size: 1.2rem; color: #f97316;"></i>'
            : '<i class="fas fa-moon" style="font-size: 1.2rem; color: #fbbf24;"></i>';
    });

    const toggleBtn = document.getElementById('toggleModulesBtn');
    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            showAllModules = !showAllModules;
            renderModules();
        });
    }

    // ===== RECHERCHE =====
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            renderModules(e.target.value);
        });
    }
};

// ========== FORMULAIRE FEEDBACK ==========
const initFeedbackForm = () => {
    const form = document.getElementById("feedbackForm");
    if (!form) return;
    
    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        
        const formData = new FormData(form);
        const messageDiv = document.getElementById("feedbackMessage");
        
        try {
            const response = await fetch("https://formspree.io/f/mvzyawwa", {
                method: "POST",
                body: formData,
                headers: { 'Accept': 'application/json' }
            });
            
            if (response.ok) {
                messageDiv.innerHTML = "Merci pour votre retour 💙";
                messageDiv.style.color = "#22c55e";
                form.reset();
            } else {
                throw new Error("Erreur d'envoi");
            }
        } catch (error) {
            messageDiv.innerHTML = "Une erreur est survenue. Veuillez réessayer.";
            messageDiv.style.color = "#ef4444";
        }
    });
};

// ========== INITIALISATION ==========
document.addEventListener('DOMContentLoaded', () => {
    renderModules();
    animateCounter();
    initTheme();
    initFeedbackForm();
    // ===== FILTRE CATEGORIES =====

    const categoryButtons = document.querySelectorAll('.category-btn');
    categoryButtons.forEach(button => {
        button.addEventListener('click', () => {
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            selectedCategory = button.dataset.category;
            const searchValue = document.getElementById('searchInput').value;
            renderModules(searchValue);
        });

    });
});