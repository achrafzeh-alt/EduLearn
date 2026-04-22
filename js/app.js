// app.js - EduLearn Core Javascript

document.addEventListener('DOMContentLoaded', () => {
    initCountdown();
    initThemeToggle();
    initLangToggle();
});

function initThemeToggle() {
    const themeBtn = document.getElementById('theme-toggle');
    if (!themeBtn) return;

    const savedTheme = localStorage.getItem('edulearn-theme') || 'dark';
    document.documentElement.className = savedTheme;
    updateThemeIcon(savedTheme);

    themeBtn.addEventListener('click', () => {
        const isDark = document.documentElement.classList.contains('dark');
        const newTheme = isDark ? 'light' : 'dark';

        document.documentElement.className = newTheme;
        localStorage.setItem('edulearn-theme', newTheme);
        updateThemeIcon(newTheme);
    });
}

function updateThemeIcon(theme) {
    const icon = document.querySelector('#theme-toggle i');
    if (!icon) return;
    if (theme === 'light') {
        icon.className = 'ph-fill ph-moon';
    } else {
        icon.className = 'ph-fill ph-sun';
    }
}

function initCountdown() {
    // Target date for Bac National (approximated for June 10, next appropriate year)
    // For demonstration, let's use a date in the future
    const currentYear = new Date().getFullYear();
    const targetDate = new Date(`June 10, ${currentYear} 08:00:00`).getTime();

    // If target date has passed for this year, use next year
    const finalTargetDate = (new Date().getTime() > targetDate)
        ? new Date(`June 10, ${currentYear + 1} 08:00:00`).getTime()
        : targetDate;

    const daysEl = document.getElementById('cd-days');
    const hoursEl = document.getElementById('cd-hours');

    if (!daysEl || !hoursEl) return;

    function update() {
        const now = new Date().getTime();
        const distance = finalTargetDate - now;

        if (distance < 0) {
            daysEl.innerText = "00";
            hoursEl.innerText = "00";
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

        daysEl.innerText = days.toString().padStart(2, '0');
        hoursEl.innerText = hours.toString().padStart(2, '0');
    }

    update();
    setInterval(update, 1000 * 60 * 60); // Update every hour
}

/* --- Translation Logic --- */
const dict = [
    { fr: "EduLearn a été créé avec une mission simple : rendre la préparation au Baccalauréat marocain accessible, efficace et moins stressante. Nous offrons aux futurs bacheliers un espace centralisé regroupant toutes les ressources nécessaires pour réussir leurs examens avec mention.", en: "EduLearn was created with a simple mission: to make preparing for the Moroccan Baccalaureate accessible, efficient, and less stressful. We offer future graduates a centralized space gathering all the resources needed to ace their exams with honors." },
    { fr: "Notre équipe est passionnée par l'éducation et comprend les défis de cette année cruciale. Que ce soit pour les mathématiques, la physique-chimie ou les SVT, nous sommes là pour t'accompagner pas à pas vers la réussite.", en: "Our team is passionate about education and understands the challenges of this crucial year. Whether it's for mathematics, physics-chemistry, or life sciences, we are here to support you step by step towards success." },
    { fr: "Accède aux cours résumés, séries d'exercices et examens nationaux précédents (PDF, Fiches).", en: "Access summary lessons, exercise series, and past national exams (PDFs, Notes)." },
    { fr: "Format PDF optimisé. Contient la forme trigonométrique, algébrique et exponentielle avec 5 exemples d'application Bac.", en: "Optimized PDF format. Contains trigonometric, algebraic, and exponential forms with 5 Bac application examples." },
    { fr: "10 exercices de difficulté progressive issues d'anciens examens nationaux (2018-2023) avec éléments de réponse.", en: "10 exercises of progressive difficulty from past national exams (2018-2023) with answer elements." },
    { fr: "Résumé visuel sous forme de carte mentale pour mémoriser les formules clés très rapidement avant l'examen.", en: "Visual summary in mind-map form to memorize key formulas very quickly before the exam." },
    { fr: "Archive chronologique complète des épreuves SVT option Sciences Maths A, accompagnée de leurs corrigés officiels.", en: "Complete chronological archive of SVT exams for Sciences Maths A, accompanied by their official answers." },
    { fr: "Explication pas-à-pas de l'intégration par parties, avec 3 exemples tirés des examens des années précédentes.", en: "Step-by-step explanation of integration by parts, with 3 examples drawn from past exams." },
    { fr: "EduLearn est ta plateforme dédiée pour exceller au Baccalauréat. Découvre nos ressources et rejoins l'aventure.", en: "EduLearn is your dedicated platform to excel in the Baccalaureate. Discover our resources and join the adventure." },
    { fr: "Teste tes connaissances scientifiques avec ce QCM de 10 questions (Maths, Physique, Chimie, SVT).", en: "Test your scientific knowledge with this 10-question MCQ (Maths, Physics, Chemistry, SVT)." },
    { fr: "Rechercher par titre, chapitre ou mot-clé (ex: 'Nombres Complexes')...", en: "Search by title, chapter or keyword (e.g., 'Complex Numbers')..." },
    { fr: "Prépare ton Bac à la vitesse de l'éclair ⚡", en: "Prepare your Bac at lightning speed ⚡" },
    { fr: "3. Math : Quelle est la limite de sin(x)/x quand x tend vers 0 ?", en: "3. Math: What is the limit of sin(x)/x as x approaches 0?" },
    { fr: "10. SVT : Le brassage intrachromosomique a lieu pendant :", en: "10. SVT: Intrachromosomal recombination takes place during:" },
    { fr: "1. Math : Quelle est la dérivée de f(x) = ln(x) ?", en: "1. Math: What is the derivative of f(x) = ln(x)?" },
    { fr: "2. Math : Si z = 1 + i, quel est le module de z ?", en: "2. Math: If z = 1 + i, what is the modulus of z?" },
    { fr: "4. Phys : Quelle est l'unité du champ magnétique (B) ?", en: "4. Phys: What is the unit of magnetic field (B)?" },
    { fr: "5. Phys : Dans un circuit RLC en résonance, l'impédance totale est égale à :", en: "5. Phys: In a resonating RLC circuit, total impedance is equal to:" },
    { fr: "6. Phys : Lors d'une chute libre sans frottement, l'accélération est :", en: "6. Phys: During free fall without friction, acceleration is:" },
    { fr: "7. Chimie : L'acide conjugué de la base NH3 est :", en: "7. Chem: The conjugate acid of the base NH3 is:" },
    { fr: "8. Chimie : pH + pOH est égal à (à 25°C) :", en: "8. Chem: pH + pOH is equal to (at 25°C):" },
    { fr: "9. SVT : L'ADN polymérase intervient lors de :", en: "9. SVT: DNA polymerase intervenes during:" },
    { fr: "Bibliothèque de Ressources", en: "Resource Library" },
    { fr: "Résumé : Nombres Complexes", en: "Summary: Complex Numbers" },
    { fr: "Série 1 : Ondes Mécaniques", en: "Series 1: Mechanical Waves" },
    { fr: "Mind-Map : Lois de Newton", en: "Mind-Map: Newton's Laws" },
    { fr: "Pack National SVT 2015-2023", en: "National SVT Pack 2015-2023" },
    { fr: "Video : Méthode d'intégration", en: "Video: Integration Method" },
    { fr: "Quiz d'Évaluation Rapide", en: "Quick Assessment Quiz" },
    { fr: "La prophase I de méiose", en: "Prophase I of meiosis" },
    { fr: "L'anaphase I de méiose", en: "Anaphase I of meiosis" },
    { fr: "L'anaphase de mitose", en: "Anaphase of mitosis" },
    { fr: "Proportionnelle à la vitesse", en: "Proportional to speed" },
    { fr: "Réinitialiser les filtres", en: "Reset Filters" },
    { fr: "Soumettre mes réponses", en: "Submit my answers" },
    { fr: "À propos de nous", en: "About Us" },
    { fr: "Nous contacter", en: "Contact Us" },
    { fr: "Type de Document", en: "Document Type" },
    { fr: "Cours & Résumés", en: "Lessons & Summaries" },
    { fr: "Séries d'exercices", en: "Exercise Series" },
    { fr: "Examens Nationaux", en: "National Exams" },
    { fr: "Schémas & Mind-Maps", en: "Diagrams & Mind-Maps" },
    { fr: "Examen National", en: "National Exam" },
    { fr: "Physique-Chimie", en: "Physics-Chemistry" },
    { fr: "Mathématiques", en: "Mathematics" },
    { fr: "Philosophie", en: "Philosophy" },
    { fr: "La transcription", en: "Transcription" },
    { fr: "La réplication", en: "Replication" },
    { fr: "La traduction", en: "Translation" },
    { fr: "Constante (g)", en: "Constant (g)" },
    { fr: "Décroissante", en: "Decreasing" },
    { fr: "Voir l'image", en: "View Image" },
    { fr: "Pack (24MB)", en: "Pack (24MB)" },
    { fr: "Changer le thème", en: "Change Theme" },
    { fr: "Changer la langue", en: "Change Language" },
    { fr: "Ton message...", en: "Your message..." },
    { fr: "Ressources", en: "Resources" },
    { fr: "Matières", en: "Subjects" },
    { fr: "Anglais", en: "English" },
    { fr: "Accueil", en: "Home" },
    { fr: "Contact", en: "Contact" },
    { fr: "Envoyer", en: "Send" },
    { fr: "Message", en: "Message" },
    { fr: "Ton nom", en: "Your name" },
    { fr: "Ton email", en: "Your email" },
    { fr: "Jours", en: "Days" },
    { fr: "Heures", en: "Hours" },
    { fr: "Quiz", en: "Quiz" },
    { fr: "Nom", en: "Name" },
    { fr: "SVT", en: "Life Sciences" },
    { fr: "Cours et Exercices", en: "Lessons and Exercises" },
    { fr: "Entrainement", en: "Training" },
    { fr: "Besoin d'aide ?", en: "Need help?" },
    { fr: "Contacter Nous", en: "Contact Us" },
    { fr: "Bon retour ! 👋", en: "Welcome back ! 👋" },
    { fr: "Connecte-toi pour continuer ta préparation au Bac.", en: "Log in to continue your Baccalaureate preparation." },
    { fr: "Adresse Email", en: "Email Address" },
    { fr: "exemple@email.com", en: "example@email.com" },
    { fr: "Mot de passe", en: "Password" },
    { fr: "Se souvenir de moi", en: "Remember me" },
    { fr: "Mot de passe oublié ?", en: "Forgot password?" },
    { fr: "Se connecter", en: "Log in" },
    { fr: "Pas encore de compte ?", en: "Don't have an account yet?" },
    { fr: "S'inscrire", en: "Sign up" },
    { fr: "La plateforme ultime pour préparer et réussir ton Baccalauréat avec excellence.", en: "The ultimate platform to prepare and succeed in your Baccalaureate with excellence." },
    { fr: "Tous droits réservés.", en: "All rights reserved." },
    { fr: "Rejoindre EduLearn 🚀", en: "Join EduLearn 🚀" },
    { fr: "Crée ton compte et commence ta préparation dès aujourd'hui.", en: "Create your account and start your preparation today." },
    { fr: "Prénom", en: "First Name" },
    { fr: "Filière", en: "Branch" },
    { fr: "Sélectionne ta filière", en: "Select your branch" },
    { fr: "Sciences Mathématiques (SM)", en: "Mathematical Sciences (SM)" },
    { fr: "Sciences Physiques (PC)", en: "Physical Sciences (PC)" },
    { fr: "Sciences de la Vie et de la Terre (SVT)", en: "Life and Earth Sciences (SVT)" },
    { fr: "Tu as déjà un compte ?", en: "Already have an account?" }
];

function initLangToggle() {
    const langBtn = document.getElementById('lang-toggle');
    if (!langBtn) return;
    
    let currentLang = localStorage.getItem('edulearn-lang') || 'fr';
    if(currentLang === 'en') {
        langBtn.innerText = 'EN';
        translatePage('en');
    } else {
        langBtn.innerText = 'FR';
    }

    langBtn.addEventListener('click', () => {
        if (currentLang === 'fr') {
            currentLang = 'en';
            langBtn.innerText = 'EN';
            translatePage('en');
        } else {
            currentLang = 'fr';
            langBtn.innerText = 'FR';
            translatePage('fr');
        }
        localStorage.setItem('edulearn-lang', currentLang);
    });
}

function translatePage(toLang) {
    const fromFn = toLang === 'en' ? (d) => d.fr : (d) => d.en;
    const toFn = toLang === 'en' ? (d) => d.en : (d) => d.fr;
    
    const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    let node;
    while(node = walk.nextNode()) {
        let text = node.nodeValue;
        if(text.trim() === '') continue;
        
        let changed = false;
        for(let entry of dict) {
            let fromStr = fromFn(entry);
            let toStr = toFn(entry);
            if(text.includes(fromStr)) {
                text = text.replace(fromStr, toStr);
                changed = true;
            }
        }
        if(changed) {
            node.nodeValue = text;
        }
    }
    
    // Attributes
    document.querySelectorAll('[placeholder]').forEach(el => {
        let ph = el.getAttribute('placeholder');
        for(let entry of dict) {
            let fromStr = fromFn(entry);
            let toStr = toFn(entry);
            if(ph === fromStr) {
                el.setAttribute('placeholder', toStr);
            }
        }
    });

    document.querySelectorAll('[title]').forEach(el => {
        let title = el.getAttribute('title');
        for(let entry of dict) {
            let fromStr = fromFn(entry);
            let toStr = toFn(entry);
            if(title === fromStr) {
                el.setAttribute('title', toStr);
            }
        }
    });
}
