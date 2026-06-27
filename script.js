/**
 * Machine à Langue - Système d'interactivité JavaScript
 * Adossé au référentiel d'apprentissage par compétences (OP 2007)
 */

// Gestionnaire d'onglets pour la progression par niveau scolaire
function switchLevel(levelId) {
    // Masquer toutes les sections
    const sections = document.querySelectorAll('.level-section');
    sections.forEach(sec => sec.classList.remove('active'));

    // Supprimer l'état actif des boutons
    const buttons = document.querySelectorAll('.nav-btn');
    buttons.forEach(btn => btn.classList.remove('active'));

    // Activer l'onglet sélectionné
    document.getElementById('level-' + levelId).classList.add('active');
    event.currentTarget.classList.add('active');
}

// Banque de données de l'évaluation formative (Items extraits directement du PDF d'OP)
const pedagogicalQuizData = {
    op_valeurs: {
        question: "Selon Philippe Perrenoud cité dans les Orientations Pédagogiques, qu'est-ce qu'une compétence ?",
        options: [
            "Une simple accumulation de savoirs théoriques et grammaticaux décontextualisés.",
            "Une capacité d'agir efficacement dans un type défini de situations, qui s'appuie sur des connaissances mais ne s'y réduit pas.",
            "L'aptitude exclusive à traduire des textes littéraires anciens vers la langue maternelle.",
            "Un exercice répétitif d'évaluation sommative de fin d'année."
        ],
        correct: 1,
        explanation: "Correct ! Les OP 2007 s'appuient sur cette définition de Perrenoud pour placer l'apprenant au centre de l'action didactique."
    },
    tc_typologie: {
        question: "Quels sont les procédés argumentatifs privilégiés identifiés dans le module de mise à niveau du Tronc Commun ?",
        options: [
            "Les didascalies, le quiproquo et la caricature sociale.",
            "Les repères spatio-temporels du récit fantastique et l'intrusion du surnaturel.",
            "L'accord ou le désaccord, la thèse, l'antithèse, le circuit argumentatif et les modalisateurs.",
            "L'expansion nominale et la subordonnée relative descriptive."
        ],
        correct: 2,
        explanation: "Exact ! Ces éléments constituent l'initiation réglementaire au raisonnement argumentatif lors du premier semestre du Tronc Commun."
    },
    1bac_boite: {
        question: "Dans l'étude de 'La Boîte à Merveilles' d'Ahmed Sefrioui (Module 1, 1ère Bac), sur quoi repose la structure de l'énonciation ?",
        options: [
            "Sur une double énonciation théâtrale complexe (dialogue / aparté).",
            "Sur le double registre du 'Je' impliquant le point de vue du narrateur adulte et du narrateur enfant.",
            "Sur une narration exclusivement coupée de la situation d'énonciation (passé simple/troisième personne).",
            "Sur un discours prescriptif d'ordre et de conseil."
        ],
        correct: 1,
        explanation: "Félicitations ! L'écriture autobiographique au programme de 1ère Bac fait coexister le regard rétrospectif de l'adulte et le vécu de l'enfant."
    },
    1bac_hugo: {
        question: "Dans le Module 3 (1ère Bac) consacré au 'Dernier Jour d'un Condamné', sous quel angle discursif le texte littéraire est-il étudié ?",
        options: [
            "Comme un simple passe-temps comique ou satirique.",
            "Comme un récit de science-fiction basé sur des déformations de la réalité.",
            "Comme un récit argumentatif fonctionnant comme un plaidoyer et un réquisitoire contre la peine de mort.",
            "Comme une comédie-ballet axée sur l'ambition bourgeoise."
        ],
        correct: 2,
        explanation: "Parfait ! L'œuvre de Victor Hugo sert de support pour analyser comment un roman à thèse défend les valeurs des droits de l'homme."
    },
    2bac_candide: {
        question: "Dans le programme de 2ème Année Bac, quels sont les procédés d'écriture majeurs à analyser dans l'étude de 'Candide' de Voltaire ?",
        options: [
            "La description valorisante et dévalorisante de la vie rurale marocaine.",
            "Le monologue intérieur tragique et la poésie épique.",
            "La satire, l'ironie, l'humour, la dérision et le comique de mots au Siècle des Lumières.",
            "Les règles strictes de la tragédie classique et des trois unités."
        ],
        correct: 2,
        explanation: "Excellent ! L'analyse textuelle de Candide au second cycle vise à faire maîtriser la structure ironique propre au conte philosophique."
    }
};

// Moteur de génération dynamique du questionnaire
function generateQuiz() {
    const selectedKey = document.getElementById('quiz-select').value;
    const item = pedagogicalQuizData[selectedKey];
    
    const container = document.getElementById('quiz-display-container');
    const feedbackBox = document.getElementById('quiz-feedback-box');
    
    // Réinitialisation des états
    feedbackBox.classList.add('hidden');
    container.classList.remove('hidden');
    
    // Structuration HTML des choix de réponses
    container.innerHTML = `
        <div class="question-text">❓ Question d'analyse : ${item.question}</div>
        <div class="radio-group">
            ${item.options.map((option, idx) => `
                <label>
                    <input type="radio" name="pedagogical-radio" value="${idx}">
                    ${option}
                </label>
            `).join('')}
        </div>
        <button class="btn-eval" style="margin-top: 15px; background-color: var(--royal-blue);" onclick="evaluateUserAnswer('${selectedKey}')">
            Soumettre pour remédiation
        </button>
    `;
}

// Fonction d'évaluation formative immédiate (Régulation continue)
function evaluateUserAnswer(key) {
    const item = pedagogicalQuizData[key];
    const checkedRadio = document.querySelector('input[name="pedagogical-radio"]:checked');
    const feedbackBox = document.getElementById('quiz-feedback-box');
    
    if (!checkedRadio) {
        alert("Veuillez cocher une proposition pour valider l'évaluation.");
        return;
    }
    
    const answerIndex = parseInt(checkedRadio.value);
    feedbackBox.classList.remove('hidden', 'correct', 'incorrect');
    
    if (answerIndex === item.correct) {
        feedbackBox.classList.add('correct');
        feedbackBox.innerHTML = `🎯 Compétence validée ! <br> <span style="font-weight:400;">${item.explanation}</span>`;
    } else {
        feedbackBox.classList.add('incorrect');
        feedbackBox.innerHTML = `❌ Écart détecté. Relisez les orientations didactiques du module et analysez de nouveau les indices textuels.`;
    }
}