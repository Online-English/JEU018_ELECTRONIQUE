// =========================================================================
// --- BASE DE DONNÉES CONSOLIDÉE (140 Mots de l'Électronique sur 7 Niveaux) ---
// =========================================================================
const electronicsData = [
    // NIVEAU 1 : Composants de base & Grandeurs (20 mots)
    { en: "Resistor", fr: "Résistance", emoji: "⚡", level: 1 },
    { en: "Capacitor", fr: "Condensateur", emoji: "🔋", level: 1 },
    { en: "Diode", fr: "Diode", emoji: "📐", level: 1 },
    { en: "LED", fr: "Diode émettrice de lumière", emoji: "💡", level: 1 },
    { en: "Transistor", fr: "Transistor", emoji: "🎛️", level: 1 },
    { en: "Switch", fr: "Interrupteur", emoji: "🔘", level: 1 },
    { en: "Battery", fr: "Pile / Batterie", emoji: "🔋", level: 1 },
    { en: "Wire", fr: "Fil électrique", emoji: "🧵", level: 1 },
    { en: "Voltage", fr: "Voltage", emoji: "⚡", level: 1 },
    { en: "Current", fr: "Courant électrique", emoji: "🌊", level: 1 },
    { en: "Resistance", fr: "Résistance (Valeur en Ohm)", emoji: "🛡️", level: 1 },
    { en: "Circuit", fr: "Circuit", emoji: "🔄", level: 1 },
    { en: "Breadboard", fr: "Plaque d'essai", emoji: "🔲", level: 1 },
    { en: "Ground", fr: "Masse / Terre", emoji: "⏧", level: 1 },
    { en: "Power supply", fr: "Alimentation électrique", emoji: "🔌", level: 1 },
    { en: "Fuse", fr: "Fusible de protection", emoji: "🧨", level: 1 },
    { en: "Inductor", fr: "Inductance ", emoji: "🌀", level: 1 },
    { en: "Node", fr: "Nœud de circuit", emoji: "📍", level: 1 },
    { en: "Schema", fr: "Schéma électronique", emoji: "📋", level: 1 },
    { en: "Multimeter", fr: "Multimètre", emoji: "📟", level: 1 },

    // NIVEAU 2 : Outillage & Soudure (20 mots)
    { en: "Soldering iron", fr: "Fer à souder", emoji: "🛠️", level: 2 },
    { en: "Solder", fr: "Étain à souder", emoji: "🧵", level: 2 },
    { en: "Flux", fr: "Flux de soudure", emoji: "🧪", level: 2 },
    { en: "Wire stripper", fr: "Pince à dénuder", emoji: "✂️", level: 2 },
    { en: "Tweezers", fr: "Pince de précision", emoji: "📐", level: 2 },
    { en: "Heat shrink tube", fr: "Gaine thermorétractable", emoji: "🧣", level: 2 },
    { en: "Desoldering pump", fr: "Pompe à dessouder", emoji: "💨", level: 2 },
    { en: "Magnifying glass", fr: "Loupe de précision", emoji: "🔍", level: 2 },
    { en: "Helping hand", fr: "Troisième main d'atelier", emoji: "🤝", level: 2 },
    { en: "Oscilloscope", fr: "Oscilloscope", emoji: "📺", level: 2 },
    { en: "Test lead", fr: "Cordon de test", emoji: "🔌", level: 2 },
    { en: "Jumper wire", fr: "Fil de liaison", emoji: "🧵", level: 2 },
    { en: "Stripping", fr: "Dénudage", emoji: "✂️", level: 2 },
    { en: "Joint", fr: "Soudure", emoji: "📍", level: 2 },
    { en: "Board", fr: "Carte électronique", emoji: "🎛️", level: 2 },
    { en: "Pliers", fr: "Pinces coupantes", emoji: "✂️", level: 2 },
    { en: "Copper", fr: "Cuivre", emoji: "🟫", level: 2 },
    { en: "Tin", fr: "Étain", emoji: "💿", level: 2 },
    { en: "Insulation", fr: "Isolant", emoji: "🛡️", level: 2 },
    { en: "Hazard", fr: "Danger", emoji: "⚠️", level: 2 },

    // NIVEAU 3 : Circuits Imprimés & Connectique (20 mots)
    { en: "PCB", fr: "Circuit imprimé", emoji: "📟", level: 3 },
    { en: "Track", fr: "Piste conductrice", emoji: "🛣️", level: 3 },
    { en: "Pad", fr: "Pastille de soudure", emoji: "🪙", level: 3 },
    { en: "Via", fr: "Trou d'interconnexion", emoji: "🕳️", level: 3 },
    { en: "Component", fr: "Composant", emoji: "🧱", level: 3 },
    { en: "Solder mask", fr: "Vernis d'épargne", emoji: "🟢", level: 3 },
    { en: "Substrate", fr: "Support isolant", emoji: "🧱", level: 3 },
    { en: "Layer", fr: "Couche de circuit", emoji: "🥞", level: 3 },
    { en: "Connector", fr: "Connecteur", emoji: "🔌", level: 3 },
    { en: "Header", fr: "Connecteur à broches / Barrette", emoji: "🦔", level: 3 },
    { en: "Socket", fr: "Support de composant / Prise", emoji: "🔌", level: 3 },
    { en: "Terminal block", fr: "Bornier", emoji: "🧱", level: 3 },
    { en: "Plug", fr: "Fiche mâle", emoji: "🔌", level: 3 },
    { en: "Jack", fr: "Prise femelle", emoji: "🔌", level: 3 },
    { en: "Pin", fr: "Broche", emoji: "📍", level: 3 },
    { en: "Surface mount", fr: "Montage en surface / CMS", emoji: "🔍", level: 3 },
    { en: "Through-hole", fr: "Trou traversant", emoji: "🕳️", level: 3 },
    { en: "Assembly", fr: "Assemblage", emoji: "🛠️", level: 3 },
    { en: "Prototype", fr: "Prototype", emoji: "🚀", level: 3 },
    { en: "Etching", fr: "Gravure chimique", emoji: "🧪", level: 3 },

    // NIVEAU 4 : Circuits Intégrés & Logique (20 mots)
    { en: "Integrated Circuit", fr: "Circuit intégré / Puce", emoji: "🎛️", level: 4 },
    { en: "Chip", fr: "Puce", emoji: "🔲", level: 4 },
    { en: "Microcontroller", fr: "Microcontrôleur", emoji: "🧠", level: 4 },
    { en: "Processor", fr: "Processeur", emoji: "🖥️", level: 4 },
    { en: "Logic gate", fr: "Porte logique", emoji: "⛩️", level: 4 },
    { en: "Clock", fr: "Horloge de synchronisation", emoji: "⏱️", level: 4 },
    { en: "Memory", fr: "Mémoire", emoji: "💾", level: 4 },
    { en: "Buffer", fr: "Tampon logique", emoji: "🛡️", level: 4 },
    { en: "Operational amplifier", fr: "Amplificateur opérationnel", emoji: "📈", level: 4 },
    { en: "Regulator", fr: "Régulateur de tension", emoji: "⚙️", level: 4 },
    { en: "Timer", fr: "Temporisateur", emoji: "⏳", level: 4 },
    { en: "Register", fr: "Registre de données", emoji: "📊", level: 4 },
    { en: "Bus", fr: "Bus de communication", emoji: "🚌", level: 4 },
    { en: "Signal", fr: "Signal électronique", emoji: "〰️", level: 4 },
    { en: "Input", fr: "Entrée", emoji: "📥", level: 4 },
    { en: "Output", fr: "Sortie", emoji: "📤", level: 4 },
    { en: "Binary", fr: "Binaire", emoji: "🔢", level: 4 },
    { en: "Pulse", fr: "Impulsion", emoji: "⚡", level: 4 },
    { en: "Frequency", fr: "Fréquence", emoji: "📊", level: 4 },
    { en: "Inverter", fr: "Inverseur logique", emoji: "🔄", level: 4 },

    // NIVEAU 5 : Traitement du Signal & Ondes (20 mots)
    { en: "Alternating current", fr: "Courant alternatif (AC)", emoji: "〰️", level: 5 },
    { en: "Direct current", fr: "Courant continu (DC)", emoji: "➖", level: 5 },
    { en: "Waveform", fr: "Forme d'onde", emoji: "📈", level: 5 },
    { en: "Sine wave", fr: "Onde sinusoïdale", emoji: "〰️", level: 5 },
    { en: "Square wave", fr: "Onde carrée", emoji: "🟦", level: 5 },
    { en: "Amplitude", fr: "Amplitude", emoji: "📐", level: 5 },
    { en: "Filter", fr: "Filtre électronique", emoji: "🗑️", level: 5 },
    { en: "Noise", fr: "Bruit parasite / Souffle", emoji: "🌫️", level: 5 },
    { en: "Interference", fr: "Interférence", emoji: "📡", level: 5 },
    { en: "Antenna", fr: "Antenne", emoji: "📡", level: 5 },
    { en: "Modulation", fr: "Modulation", emoji: "📻", level: 5 },
    { en: "Demodulation", fr: "Démodulation", emoji: "📻", level: 5 },
    { en: "Bandwidth", fr: "Bande passante", emoji: "🛣️", level: 5 },
    { en: "Resonance", fr: "Résonance", emoji: "🔊", level: 5 },
    { en: "Coupling", fr: "Couplage", emoji: "🔗", level: 5 },
    { en: "Decoupling", fr: "Découplage", emoji: "✂️", level: 5 },
    { en: "Attenuation", fr: "Atténuation", emoji: "📉", level: 5 },
    { en: "Gain", fr: "Gain d'amplification", emoji: "📈", level: 5 },
    { en: "Distortion", fr: "Distorsion", emoji: "🌀", level: 5 },
    { en: "Oscillation", fr: "Oscillation", emoji: "⚡", level: 5 },

    // NIVEAU 6 : Capteurs, Actionneurs & Robotique (20 mots)
    { en: "Sensor", fr: "Capteur", emoji: "👁️", level: 6 },
    { en: "Actuator", fr: "Actionneur", emoji: "⚙️", level: 6 },
    { en: "Motor", fr: "Moteur électrique", emoji: "⚙️", level: 6 },
    { en: "Servo motor", fr: "Servomoteur", emoji: "⚙️", level: 6 },
    { en: "Stepper motor", fr: "Moteur pas-à-pas", emoji: "⚙️", level: 6 },
    { en: "Relay", fr: "Relais électromécanique", emoji: "🔌", level: 6 },
    { en: "Potentiometer", fr: "Potentiomètre", emoji: "🎛️", level: 6 },
    { en: "Photodiode", fr: "Photodiode", emoji: "👁️", level: 6 },
    { en: "Thermistor", fr: "Thermistance", emoji: "🌡️", level: 6 },
    { en: "Optocoupler", fr: "Optocoupleur", emoji: "👁️‍🗨️", level: 6 },
    { en: "Encoder", fr: "Codeur rotatif", emoji: "🔢", level: 6 },
    { en: "Solenoid", fr: "Électroaimant", emoji: "🌀", level: 6 },
    { en: "Buzzer", fr: "Bipeur", emoji: "📢", level: 6 },
    { en: "Display", fr: "Écran d'affichage", emoji: "📺", level: 6 },
    { en: "LCD", fr: "Écran LCD", emoji: "🖥️", level: 6 },
    { en: "Driver", fr: "Pilote de puissance / Driver", emoji: "🏎️", level: 6 },
    { en: "Calibration", fr: "Calibrage / Étalonnage", emoji: "📐", level: 6 },
    { en: "Feedback", fr: "Retour d'information", emoji: "🔄", level: 6 },
    { en: "Automation", fr: "Automatisation", emoji: "🤖", level: 6 },
    { en: "Robot", fr: "Robot", emoji: "🤖", level: 6 },

    // NIVEAU 7 : Théorie Avancée & Dépannage (20 mots)
    { en: "Impedance", fr: "Impédance", emoji: "⚡", level: 7 },
    { en: "Capacitance", fr: "Capacité électrique", emoji: "🔋", level: 7 },
    { en: "Inductance", fr: "Inductance physique", emoji: "🌀", level: 7 },
    { en: "Ohm's law", fr: "Loi d'Ohm", emoji: "📐", level: 7 },
    { en: "Kirchhoff's laws", fr: "Lois de Kirchhoff", emoji: "📐", level: 7 },
    { en: "Power dissipation", fr: "Dissipation de puissance", emoji: "🔥", level: 7 },
    { en: "Heat sink", fr: "Dissipateur thermique", emoji: "🧊", level: 7 },
    { en: "Short circuit", fr: "Court-circuit", emoji: "💥", level: 7 },
    { en: "Open circuit", fr: "Circuit ouvert", emoji: "🚫", level: 7 },
    { en: "Troubleshooting", fr: "Dépannage", emoji: "🛠️", level: 7 },
    { en: "Continuity", fr: "Continuité électrique", emoji: "🔗", level: 7 },
    { en: "Ground loop", fr: "Boucle de masse", emoji: "🔄", level: 7 },
    { en: "Voltage drop", fr: "Chute de tension", emoji: "📉", level: 7 },
    { en: "Overload", fr: "Surcharge", emoji: "⚠️", level: 7 },
    { en: "ESD", fr: "Décharge électrostatique", emoji: "⚡", level: 7 },
    { en: "Soldering defect", fr: "Défaut de soudure", emoji: "❌", level: 7 },
    { en: "Schematic analysis", fr: "Analyse de schéma", emoji: "📋", level: 7 },
    { en: "Firmware", fr: "Firmware", emoji: "💾", level: 7 },
    { en: "Oscilloscope trace", fr: "Trace d'oscilloscope", emoji: "📉", level: 7 },
    { en: "Hardware verification", fr: "Validation matérielle", emoji: "🔬", level: 7 }
];

// --- ÉTATS GÉNÉRAUX & STATISTIQUES ---
let currentStreak = 0, maxStreak = 0, totalPoints = 0;
let highScores = { quiz: 0, speak: 0, timeattack: 0 };
let favoriteComponents = [];
let errorHistory = []; 
let unlockedBadges = []; 
let audioSpeed = 1.0;
let filterOnlyFavs = false;
let searchDirection = 'EN_FR';
let globalAudioCtx = null; 
let selectedVocabularyLevel = 1; 

// --- CONFIGURATION DES BADGES GAMING ---
const badgesDatabase = [
    { id: "first_perfect", title: "Signal Pur ! 🎯", desc: "Un perfect de 10/10 en Étalonnage. Aucun bruit parasite.", icon: "⚡", color: "bg-amber-500 shadow-[0_4px_10px_rgba(245,158,11,0.4)]" },
    { id: "streak_15", title: "Supra-Conducteur ! 🔥", desc: "Série légendaire de 15 bonnes réponses alignées sans coupure.", icon: "🔥", color: "bg-red-500 shadow-[0_4px_10px_rgba(239,68,68,0.4)]" },
    { id: "time_20", title: "Overclocké 🕒", desc: "20 circuits stabilisés en mode Fusion Chrono !", icon: "🚀", color: "bg-cyan-500 shadow-[0_4px_10px_rgba(6,182,212,0.4)]" },
    { id: "polyglotte", title: "Hacker Hardware 🦾", desc: "Tu as débloqué l'accès aux couches de logique avancée.", icon: "🔑", color: "bg-purple-500 shadow-[0_4px_10px_rgba(168,85,247,0.4)]" }
];

function getNextExerciseWord() {
    const currentLevelWords = electronicsData.filter(f => f.level === parseInt(selectedVocabularyLevel));
    const currentLevelErrors = errorHistory.filter(err => err.level === parseInt(selectedVocabularyLevel));
    if (currentLevelErrors.length > 0 && Math.random() < 0.35) {
        return currentLevelErrors[Math.floor(Math.random() * currentLevelErrors.length)];
    }
    return currentLevelWords[Math.floor(Math.random() * currentLevelWords.length)];
}

function checkAndUnlockBadge(badgeId) {
    if (!unlockedBadges.includes(badgeId)) {
        unlockedBadges.push(badgeId);
        localStorage.setItem('oe_unlocked_badges_elec', JSON.stringify(unlockedBadges));
        triggerConfetti();
        if(typeof renderBadgesUI === 'function') renderBadgesUI();
    }
}

// --- MODULE AUDIO ---
let preferredVoice = null;
function initVoices() {
    if (!('speechSynthesis' in window)) return;
    const voices = window.speechSynthesis.getVoices();
    if (voices.length === 0) return;
    let bestVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en') && (voice.name.includes('Google') || voice.name.includes('Natural') || voice.name.includes('Neural') || voice.name.includes('Premium')));
    if (!bestVoice) bestVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en') && !voice.name.includes('Desktop'));
    if (!bestVoice) bestVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en'));
    if (bestVoice) preferredVoice = bestVoice;
}
if ('speechSynthesis' in window) {
    if (window.speechSynthesis.onvoiceschanged !== undefined) window.speechSynthesis.onvoiceschanged = initVoices;
    initVoices();
}

function setAudioSpeed(speed) {
    audioSpeed = speed;
    const btnNormal = document.getElementById('speed-normal');
    const btnSlow = document.getElementById('speed-slow');
    if (btnNormal && btnSlow) {
        if (speed === 1.0) {
            btnNormal.className = "px-3 py-1.5 bg-brandBlue text-white rounded-lg font-black shadow-sm border border-brandGreen";
            btnSlow.className = "px-3 py-1.5 bg-gray-900 text-gray-300 rounded-lg flex items-center gap-1 hover:bg-gray-800 font-bold border border-white/10";
        } else {
            btnNormal.className = "px-3 py-1.5 bg-gray-900 text-gray-300 rounded-lg font-bold hover:bg-gray-800 border border-white/10";
            btnSlow.className = "px-3 py-1.5 bg-brandBlue text-white rounded-lg flex items-center gap-1 font-black shadow-sm border border-brandGreen";
        }
    }
}

function playAudio(text) {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-US';
        utterance.rate = audioSpeed;
        if (!preferredVoice) initVoices();
        if (preferredVoice) utterance.voice = preferredVoice;
        window.speechSynthesis.speak(utterance);
    } else {
        const encodedText = encodeURIComponent(text.toLowerCase());
        const audioUrl = `https://translate.google.com/translate_tts?ie=UTF-8&tl=en&client=tw-ob&q=${encodedText}`;
        const audio = new Audio(audioUrl);
        audio.playbackRate = audioSpeed;
        audio.play().catch(e => console.log("Audio failure:", e));
    }
}

function playSoundEffect(type) {
    if (!window.AudioContext && !window.webkitAudioContext) return;
    if (!globalAudioCtx) globalAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (globalAudioCtx.state === 'suspended') globalAudioCtx.resume();
    const osc = globalAudioCtx.createOscillator();
    const gain = globalAudioCtx.createGain();
    osc.connect(gain); gain.connect(globalAudioCtx.destination);
    if (type === 'success') {
        osc.frequency.setValueAtTime(587.33, globalAudioCtx.currentTime); // Note synthwave propre
        osc.frequency.setValueAtTime(880.00, globalAudioCtx.currentTime + 0.08);
        gain.gain.setValueAtTime(0.08, globalAudioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, globalAudioCtx.currentTime + 0.3);
        osc.start(); osc.stop(globalAudioCtx.currentTime + 0.3);
    } else if (type === 'fail') {
        osc.frequency.setValueAtTime(220.00, globalAudioCtx.currentTime);
        osc.frequency.setValueAtTime(130.81, globalAudioCtx.currentTime + 0.12);
        gain.gain.setValueAtTime(0.12, globalAudioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, globalAudioCtx.currentTime + 0.4);
        osc.start(); osc.stop(globalAudioCtx.currentTime + 0.4);
    }
}

function triggerConfetti() {
    for (let i = 0; i < 40; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.backgroundColor = ['#FF007F', '#00FFCC', '#6C5CE7', '#FFD166'][Math.floor(Math.random() * 4)];
        confetti.style.transform = `scale(${Math.random() * 0.8 + 0.5})`;
        confetti.style.animationDelay = Math.random() * 1.2 + 's';
        document.body.appendChild(confetti);
        setTimeout(() => confetti.remove(), 4000);
    }
}

// --- HISTORIQUE DES ERREURS ---
function registerError(compObj) {
    if (!errorHistory.some(f => f.en === compObj.en)) {
        errorHistory.push(compObj);
        localStorage.setItem('oe_error_history_elec', JSON.stringify(errorHistory));
    }
}
function removeError(englishName) {
    errorHistory = errorHistory.filter(f => f.en !== englishName);
    localStorage.setItem('oe_error_history_elec', JSON.stringify(errorHistory));
}

function getUserPlayerLevel() {
    return Math.floor(totalPoints / 150) + 1;
}

// --- SYSTEME DE GRADES CYBER ---
function updateLevelAndTitle() {
    const pLevel = getUserPlayerLevel();
    const levelEl = document.getElementById('user-level');
    const titleEl = document.getElementById('user-title');
    if (levelEl) levelEl.innerText = pLevel;

    let title = "Noob du Breadboard 🎛️";
    if (pLevel >= 3) title = "Soudeur d'Étain Junior 🔌";
    if (pLevel >= 6) title = "Hacker de Puces CMS 🧠";
    if (pLevel >= 5) checkAndUnlockBadge("polyglotte"); 
    if (pLevel >= 9) title = "Maître des Portes Logiques ⚡";
    if (pLevel >= 12) title = "Architecte de Microprocesseurs 🖥️";
    if (pLevel >= 15) title = "Dieu du Hardware Cyberpunk 🌌";

    if (titleEl) titleEl.innerText = title;
    if (typeof updateLevelLockUI === 'function') updateLevelLockUI();
}

function resetStats() {
    if (confirm("Confirmer la purge complète de l'EEPROM et l'annulation de tes stats Électronique ?")) {
        const keysToRemove = ['oe_total_points_elec', 'oe_high_quiz_elec', 'oe_high_speak_elec', 'oe_high_timeattack_elec', 'oe_max_streak_elec', 'oe_fav_elec', 'oe_error_history_elec', 'oe_unlocked_badges_elec'];
        keysToRemove.forEach(key => localStorage.removeItem(key));
        totalPoints = 0; highScores = { quiz: 0, speak: 0, timeattack: 0 }; maxStreak = 0; currentStreak = 0; errorHistory = []; unlockedBadges = []; favoriteComponents = [];
        document.getElementById('total-points').innerText = totalPoints;
        document.getElementById('streak-count').innerText = currentStreak;
        document.getElementById('stat-high-quiz').innerText = 0;
        document.getElementById('stat-high-speak').innerText = 0;
        document.getElementById('stat-high-timeattack').innerText = 0;
        document.getElementById('stat-max-streak').innerText = 0;
        updateLevelAndTitle();
        if (typeof renderDict === 'function') renderDict();
        if (typeof updateFlashcard === 'function') updateFlashcard();
        if (typeof renderBadgesUI === 'function') renderBadgesUI();
        if (typeof renderErrorHistory === 'function') renderErrorHistory();
        alert("Mémoire flash vidée. Prêt pour un nouveau cycle de boot !");
    }
}

function saveStats() {
    localStorage.setItem('oe_total_points_elec', totalPoints);
    localStorage.setItem('oe_high_quiz_elec', highScores.quiz);
    localStorage.setItem('oe_high_speak_elec', highScores.speak); 
    localStorage.setItem('oe_high_timeattack_elec', highScores.timeattack);
    localStorage.setItem('oe_max_streak_elec', maxStreak);
}

function loadStats() {
    totalPoints = parseInt(localStorage.getItem('oe_total_points_elec')) || 0;
    highScores.quiz = parseInt(localStorage.getItem('oe_high_quiz_elec')) || 0;
    highScores.speak = parseInt(localStorage.getItem('oe_high_speak_elec')) || 0; 
    highScores.timeattack = parseInt(localStorage.getItem('oe_high_timeattack_elec')) || 0;
    maxStreak = parseInt(localStorage.getItem('oe_max_streak_elec')) || 0;
    favoriteComponents = JSON.parse(localStorage.getItem('oe_fav_elec')) || [];
    errorHistory = JSON.parse(localStorage.getItem('oe_error_history_elec')) || [];
    unlockedBadges = JSON.parse(localStorage.getItem('oe_unlocked_badges_elec')) || [];
    
    document.documentElement.classList.add('dark');
    
    const totalPointsEl = document.getElementById('total-points');
    if (totalPointsEl) totalPointsEl.innerText = totalPoints;
    updateLevelAndTitle();
}