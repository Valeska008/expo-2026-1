// ========================================
// GIDPAM - MAIN SCRIPT
// Landing Page Functions
// ========================================

// Translations
const translations = {
    fr: {
        nav_features: "Fonctionnalités",
        nav_about: "À propos",
        nav_contact: "Contact",
        nav_login: "Connexion",
        nav_register: "S'inscrire",
        nav_home: "Accueil",
        hero_badge: "GidPam - Ton guide d'avenir",
        hero_title_1: "Construis",
        hero_title_2: "ton avenir",
        hero_title_3: "avec confiance",
        hero_description: "GidPam est ton guide d'orientation personnel. Pose tes questions sur les études, les carrières, les bourses et reçois des conseils personnalisés pour réussir ton parcours.",
        hero_cta: "Commencer une conversation",
        hero_learn_more: "En savoir plus",
        stat_students: "Étudiants aidés",
        stat_careers: "Filières couvertes",
        stat_available: "Disponible",
        preview_status: "En ligne",
        preview_msg_1: "Bonjou! Mwen la pou ede w. Ki kesyon ou genyen sou avni w?",
        preview_msg_2: "Je veux devenir médecin mais je ne sais pas par où commencer...",
        features_badge: "Fonctionnalités",
        features_title: "Tout ce dont tu as besoin pour réussir",
        features_description: "Des outils puissants pour t'accompagner dans ton parcours d'orientation",
        feature_1_title: "Orientation Scolaire",
        feature_1_desc: "Découvre les filières adaptées à tes intérêts et capacités.",
        feature_2_title: "Études à l'Étranger",
        feature_2_desc: "Informations sur les bourses et les universités internationales.",
        feature_3_title: "Soutien Émotionnel",
        feature_3_desc: "Un espace bienveillant pour parler de tes inquiétudes.",
        feature_4_title: "Carrières Tech",
        feature_4_desc: "Explore les métiers du numérique.",
        feature_5_title: "Conseils Pratiques",
        feature_5_desc: "Des astuces pour réussir tes examens et préparer ton CV.",
        feature_6_title: "Adapté à Haïti",
        feature_6_desc: "Des conseils qui tiennent compte du contexte haïtien.",
        about_badge: "Notre Mission",
        about_title: "Accompagner chaque jeune vers son potentiel",
        about_p1: "GidPam est né d'une volonté simple : aider les jeunes haïtiens à naviguer dans leurs choix d'orientation avec confiance et clarté.",
        about_p2: "Que tu viennes d'un milieu modeste ou que tu fasses face à des incertitudes, GidPam est là pour t'écouter et te guider.",
        about_check_1: "Gratuit et accessible",
        about_check_2: "Confidentiel et bienveillant",
        about_check_3: "Disponible en créole, français et anglais",
        about_quote: "Chak jèn gen yon potansyèl. Nou la pou ede w dekouvri pa w la.",
        about_cite: "- L'équipe GidPam",
        cta_title: "Prêt à découvrir ton chemin?",
        cta_description: "Commence une conversation gratuite avec GidPam.",
        cta_button: "Parler avec GidPam",
        footer_tagline: "Ton conseiller d'orientation personnel.",
        footer_navigation: "Navigation",
        footer_contact: "Contact",
        footer_languages: "Langues",
        footer_chat: "Chat",
        footer_rights: "Tous droits réservés.",
        footer_project: "Projet de fin d'année",
        modal_login_title: "Connexion",
        modal_login_subtitle: "Content de te revoir!",
        modal_register_title: "Inscription",
        modal_register_subtitle: "Crée ton compte gratuitement",
        form_email: "Email",
        form_password: "Mot de passe",
        form_name: "Nom complet",
        form_confirm: "Confirmer le mot de passe",
        btn_login: "Se connecter",
        btn_register: "Créer mon compte",
        modal_no_account: "Pas encore de compte?",
        modal_register_link: "S'inscrire",
        modal_has_account: "Déjà un compte?",
        modal_login_link: "Se connecter",
        toast_login_success: "Connexion réussie! Bienvenue!",
        toast_register_success: "Compte créé avec succès!"
    },
    en: {
        nav_features: "Features",
        nav_about: "About",
        nav_contact: "Contact",
        nav_login: "Login",
        nav_register: "Sign up",
        nav_home: "Home",
        hero_badge: "GidPam - Your guide to the future",
        hero_title_1: "Build",
        hero_title_2: "your future",
        hero_title_3: "with confidence",
        hero_description: "GidPam is your personal career guide. Ask questions about studies, careers, scholarships and receive personalized advice to succeed.",
        hero_cta: "Start a conversation",
        hero_learn_more: "Learn more",
        stat_students: "Students helped",
        stat_careers: "Fields covered",
        stat_available: "Available",
        preview_status: "Online",
        preview_msg_1: "Hello! I'm here to help. What questions do you have about your future?",
        preview_msg_2: "I want to become a doctor but I don't know where to start...",
        features_badge: "Features",
        features_title: "Everything you need to succeed",
        features_description: "Powerful tools to accompany you in your journey",
        feature_1_title: "Academic Guidance",
        feature_1_desc: "Discover fields suited to your interests and abilities.",
        feature_2_title: "Study Abroad",
        feature_2_desc: "Information on scholarships and international universities.",
        feature_3_title: "Emotional Support",
        feature_3_desc: "A caring space to talk about your worries.",
        feature_4_title: "Tech Careers",
        feature_4_desc: "Explore digital professions.",
        feature_5_title: "Practical Advice",
        feature_5_desc: "Tips to pass your exams and prepare your CV.",
        feature_6_title: "Adapted to Haiti",
        feature_6_desc: "Advice that considers the Haitian context.",
        about_badge: "Our Mission",
        about_title: "Guiding every young person to their potential",
        about_p1: "GidPam was born from a simple desire: to help Haitian youth navigate their career choices with confidence.",
        about_p2: "Whether you come from a modest background or face uncertainties, GidPam is here to listen and guide you.",
        about_check_1: "Free and accessible",
        about_check_2: "Confidential and caring",
        about_check_3: "Available in Creole, French and English",
        about_quote: "Every young person has potential. We are here to help you discover yours.",
        about_cite: "- The GidPam Team",
        cta_title: "Ready to discover your path?",
        cta_description: "Start a free conversation with GidPam.",
        cta_button: "Talk with GidPam",
        footer_tagline: "Your personal career advisor.",
        footer_navigation: "Navigation",
        footer_contact: "Contact",
        footer_languages: "Languages",
        footer_chat: "Chat",
        footer_rights: "All rights reserved.",
        footer_project: "Final year project",
        modal_login_title: "Login",
        modal_login_subtitle: "Welcome back!",
        modal_register_title: "Sign Up",
        modal_register_subtitle: "Create your free account",
        form_email: "Email",
        form_password: "Password",
        form_name: "Full name",
        form_confirm: "Confirm password",
        btn_login: "Log in",
        btn_register: "Create my account",
        modal_no_account: "Don't have an account?",
        modal_register_link: "Sign up",
        modal_has_account: "Already have an account?",
        modal_login_link: "Log in",
        toast_login_success: "Login successful! Welcome!",
        toast_register_success: "Account created successfully!"
    },
    ht: {
        nav_features: "Fonksyon yo",
        nav_about: "Konsènan",
        nav_contact: "Kontakte",
        nav_login: "Konekte",
        nav_register: "Enskri",
        nav_home: "Akèy",
        hero_badge: "GidPam - Gid avni ou",
        hero_title_1: "Bati",
        hero_title_2: "avni w",
        hero_title_3: "avèk konfyans",
        hero_description: "GidPam se gid oryantasyon pèsonèl ou. Poze kesyon w sou etid, karyè, bous ak resevwa konsèy pèsonalize pou reyisi.",
        hero_cta: "Kòmanse yon konvèsasyon",
        hero_learn_more: "Aprann plis",
        stat_students: "Elèv ki jwenn èd",
        stat_careers: "Domèn yo kouvri",
        stat_available: "Disponib",
        preview_status: "An liy",
        preview_msg_1: "Bonjou! Mwen la pou ede w. Ki kesyon ou genyen sou avni w?",
        preview_msg_2: "Mwen vle vin doktè men mwen pa konnen kote pou kòmanse...",
        features_badge: "Fonksyon yo",
        features_title: "Tout sa ou bezwen pou reyisi",
        features_description: "Zouti pwisan pou akonpanye w",
        feature_1_title: "Oryantasyon Lekòl",
        feature_1_desc: "Dekouvri domèn ki adapte ak enterè w ak kapasite w.",
        feature_2_title: "Etid Aletranje",
        feature_2_desc: "Enfòmasyon sou bous ak inivèsite entènasyonal.",
        feature_3_title: "Sipò Emosyonèl",
        feature_3_desc: "Yon espas byenveyan pou pale de enkyetid ou.",
        feature_4_title: "Karyè Tech",
        feature_4_desc: "Eksplore metye nimerik yo.",
        feature_5_title: "Konsèy Pratik",
        feature_5_desc: "Astiis pou pase egzamen w epi prepare CV w.",
        feature_6_title: "Adapte pou Ayiti",
        feature_6_desc: "Konsèy ki konsidere kontèks Ayisyen an.",
        about_badge: "Misyon Nou",
        about_title: "Akonpanye chak jèn nan potansyèl li",
        about_p1: "GidPam fèt ak yon volonte senp: ede jèn Ayisyen yo navige nan chwa oryantasyon yo ak konfyans.",
        about_p2: "Kit ou soti nan yon milye modes oswa ou fè fas ak ensètitid, GidPam la pou koute w epi gide w.",
        about_check_1: "Gratis epi aksesib",
        about_check_2: "Konfidansyèl epi byenveyan",
        about_check_3: "Disponib an kreyòl, fransè ak anglè",
        about_quote: "Chak jèn gen yon potansyèl. Nou la pou ede w dekouvri pa w la.",
        about_cite: "- Ekip GidPam a",
        cta_title: "Prè pou dekouvri chemen w?",
        cta_description: "Kòmanse yon konvèsasyon gratis ak GidPam.",
        cta_button: "Pale ak GidPam",
        footer_tagline: "Konseye oryantasyon pèsonèl ou.",
        footer_navigation: "Navigasyon",
        footer_contact: "Kontak",
        footer_languages: "Lang",
        footer_chat: "Chat",
        footer_rights: "Tout dwa rezève.",
        footer_project: "Pwojè fen ane",
        modal_login_title: "Konekte",
        modal_login_subtitle: "Byenveni ankò!",
        modal_register_title: "Enskri",
        modal_register_subtitle: "Kreye kont ou gratis",
        form_email: "Imèl",
        form_password: "Modpas",
        form_name: "Non konplè",
        form_confirm: "Konfime modpas",
        btn_login: "Konekte",
        btn_register: "Kreye kont mwen",
        modal_no_account: "Ou poko gen kont?",
        modal_register_link: "Enskri",
        modal_has_account: "Ou gen kont deja?",
        modal_login_link: "Konekte",
        toast_login_success: "Koneksyon reyisi! Byenveni!",
        toast_register_success: "Kont kreye avèk siksè!"
    }
};

// Current language
let currentLang = localStorage.getItem('avniou_lang') || 'fr';

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', () => {
    applyTranslations(currentLang);
    updateLangDisplay(currentLang);
    initMobileMenu();
    initLanguageSelector();
});

// Apply translations
function applyTranslations(lang) {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });
    document.documentElement.lang = lang === 'ht' ? 'ht' : (lang === 'en' ? 'en' : 'fr');
}

// Update language display
function updateLangDisplay(lang) {
    const currentLangEl = document.getElementById('currentLang');
    if (currentLangEl) currentLangEl.textContent = lang.toUpperCase();
    
    document.querySelectorAll('.lang-option').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === lang);
    });
    document.querySelectorAll('.mobile-lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === lang);
    });
}

// Set language
function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('avniou_lang', lang);
    applyTranslations(lang);
    updateLangDisplay(lang);
    document.querySelectorAll('.language-selector').forEach(el => el.classList.remove('open'));
}

// Language selector
function initLanguageSelector() {
    const langBtn = document.getElementById('langBtn');
    const langSelector = langBtn?.closest('.language-selector');
    
    if (langBtn && langSelector) {
        langBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            langSelector.classList.toggle('open');
        });
    }
    
    document.querySelectorAll('.lang-option').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            setLanguage(btn.dataset.lang);
        });
    });
    
    document.querySelectorAll('.mobile-lang-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            setLanguage(btn.dataset.lang);
        });
    });
    
    document.querySelectorAll('.footer-lang-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            setLanguage(btn.dataset.lang);
        });
    });
    
    document.addEventListener('click', () => {
        document.querySelectorAll('.language-selector').forEach(el => el.classList.remove('open'));
    });
}

// Mobile menu
function initMobileMenu() {
    const menuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    
    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => mobileMenu.classList.toggle('open'));
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => mobileMenu.classList.remove('open'));
        });
    }
}

// Auth Modal Functions
function openAuthModal(type) {
    const modal = document.getElementById('authModal');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const modalTitle = document.getElementById('modalTitle');
    const modalSubtitle = document.getElementById('modalSubtitle');
    const switchToRegisterText = document.getElementById('switchToRegisterText');
    const switchToLoginText = document.getElementById('switchToLoginText');
    
    if (type === 'login') {
        loginForm.classList.remove('hidden');
        registerForm.classList.add('hidden');
        switchToRegisterText.classList.remove('hidden');
        switchToLoginText.classList.add('hidden');
        modalTitle.setAttribute('data-i18n', 'modal_login_title');
        modalSubtitle.setAttribute('data-i18n', 'modal_login_subtitle');
    } else {
        loginForm.classList.add('hidden');
        registerForm.classList.remove('hidden');
        switchToRegisterText.classList.add('hidden');
        switchToLoginText.classList.remove('hidden');
        modalTitle.setAttribute('data-i18n', 'modal_register_title');
        modalSubtitle.setAttribute('data-i18n', 'modal_register_subtitle');
    }
    
    applyTranslations(currentLang);
    modal.classList.add('open');
    
    const mobileMenu = document.getElementById('mobileMenu');
    if (mobileMenu) mobileMenu.classList.remove('open');
}

function closeAuthModal() {
    document.getElementById('authModal').classList.remove('open');
}

function switchAuthForm(type) {
    openAuthModal(type);
}

function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    localStorage.setItem('avniou_user', JSON.stringify({ email, loggedIn: true }));
    closeAuthModal();
    showToast(translations[currentLang].toast_login_success);
    setTimeout(() => { window.location.href = 'chat.html'; }, 1500);
}

function handleRegister(e) {
    e.preventDefault();
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const confirm = document.getElementById('registerConfirm').value;
    
    if (password !== confirm) {
        alert(currentLang === 'en' ? 'Passwords do not match!' : 
              currentLang === 'ht' ? 'Modpas yo pa menm!' : 
              'Les mots de passe ne correspondent pas!');
        return;
    }
    
    localStorage.setItem('avniou_user', JSON.stringify({ name, email, loggedIn: true }));
    closeAuthModal();
    showToast(translations[currentLang].toast_register_success);
    setTimeout(() => { window.location.href = 'chat.html'; }, 1500);
}

function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    if (toast && toastMessage) {
        toastMessage.textContent = message;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 3000);
    }
}

// Close modal on overlay click or Escape
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal-overlay')) closeAuthModal();
});
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAuthModal();
});
