// Curated Vault Items (English)
const CURATED_VAULT = [
    {
        id: 'vault-1',
        category: 'relationships',
        title: { en: 'Record the Stories of Your Parents & Elders' },
        description: { en: 'Sit down with them, open a voice recorder, and ask 10 sweet questions about their childhood, love story, and life lessons.' },
        impact: { en: 'Life-long family memories' },
        timeframe: { en: '1 Weekend' },
        steps: {
            en: [
                'Write down 5 best questions on paper (15 mins)',
                'Fix a time to sit together over tea/coffee',
                'Start a 30-minute voice recording on your phone',
                'Securely backup the audio file to Google Drive'
            ]
        }
    },
    {
        id: 'vault-2',
        category: 'relationships',
        title: { en: 'Write a Sincere Thank You Letter to an Old Mentor' },
        description: { en: 'Write a letter to someone who changed your life years ago, telling them the positive impact they had on you.' },
        impact: { en: 'A deep relationship and true gratitude' },
        timeframe: { en: '1 Hour' },
        steps: {
            en: [
                'Open a blank page and write the first paragraph (15 mins)',
                'List 3 specific things they did that changed your path',
                'Search for their email or mailing address',
                'Send the letter and put a smile on their face'
            ]
        }
    },
    {
        id: 'vault-3',
        category: 'creativity',
        title: { en: 'Record Your First Original Song or Poem' },
        description: { en: 'Compose a simple tune on a guitar, piano, or phone app, write a few verses, and share it with 3 friends.' },
        impact: { en: 'Unleash your inner creativity forever' },
        timeframe: { en: '2 Weeks' },
        steps: {
            en: [
                'Hum a simple tune and record it on your phone (15 mins)',
                'Write 2 verses and 1 chorus line',
                'Record it using a voice memo app',
                'Share it with a close friend'
            ]
        }
    },
    {
        id: 'vault-4',
        category: 'adventure',
        title: { en: 'Go on a Solo Camping or Nature Trip' },
        description: { en: 'Spend 24 hours in nature away from your phone, watch the sunrise, and let your mind completely unplug.' },
        impact: { en: 'Mental clarity and a fresh perspective' },
        timeframe: { en: '1 Weekend' },
        steps: {
            en: [
                'Search for a peaceful camping site nearby (15 mins)',
                'Pack essential gear and a water bottle',
                'Spend one night without any mobile notifications',
                'Write down your thoughts in a diary the next morning'
            ]
        }
    },
    {
        id: 'vault-5',
        category: 'creativity',
        title: { en: 'Master Cooking 3 Restaurant-Style Dishes' },
        description: { en: 'Learn and perfect 3 signature dishes that you can cook with confidence for guests or family members.' },
        impact: { en: 'Self-reliance and hospitality confidence' },
        timeframe: { en: '3 Weeks' },
        steps: {
            en: [
                'Select 3 recipes and make a grocery list (15 mins)',
                'Buy fresh ingredients for the first recipe',
                'Cook the first dish step-by-step',
                'Serve it lovingly to your family members'
            ]
        }
    },
    {
        id: 'vault-6',
        category: 'legacy',
        title: { en: 'Publish Your Own Digital Mini-Guide or Book' },
        description: { en: 'Compile your life lessons, specialized skills, or experiences into a beautiful 20-page PDF handbook.' },
        impact: { en: 'A permanent document of your unique knowledge' },
        timeframe: { en: '1 Month' },
        steps: {
            en: [
                'Write down 5 main outline topics on paper (15 mins)',
                'Write 300 words every morning for 7 days',
                'Design a clean PDF in Canva or Google Docs',
                'Share it with 10 friends and colleagues'
            ]
        }
    },
    {
        id: 'vault-7',
        category: 'adventure',
        title: { en: 'Complete a 48-Hour Digital Detox' },
        description: { en: 'Shut down your smartphone, laptop, and social media for 2 full days and experience absolute presence.' },
        impact: { en: 'Dopamine reset and screen addiction relief' },
        timeframe: { en: '1 Weekend' },
        steps: {
            en: [
                'Inform family how to reach you in emergencies (15 mins)',
                'Lock your phone in a drawer',
                'Read physical books, write, and walk in nature',
                'Write about your experience in a paper journal'
            ]
        }
    },
    {
        id: 'vault-8',
        category: 'creativity',
        title: { en: 'Create a Canvas Painting for Your Room' },
        description: { en: 'Buy a blank canvas and acrylic paints, and create a custom piece of art to hang on your wall.' },
        impact: { en: 'Daily joy of seeing your handmade art' },
        timeframe: { en: '1 Weekend' },
        steps: {
            en: [
                'Order a canvas and acrylic paints online (15 mins)',
                'Select color shades matching your room interior',
                'Paint freely without judgment or fear of mistakes',
                'Frame and hang it proudly on your wall'
            ]
        }
    }
];

// Localization Dictionary (English)
const TRANSLATIONS = {
    tab_reality: { en: "My Time" },
    tab_vault: { en: "Someday Vault" },
    tab_blueprint: { en: "Action Plans" },
    tab_sprint: { en: "15-Min Sprint" },
    tab_weekly: { en: "Goals & Wins" },
    tab_contract: { en: "Future Promise" },
    tab_reality_mob: { en: "Time" },
    tab_vault_mob: { en: "Vault" },
    tab_blueprint_mob: { en: "Plans" },
    tab_sprint_mob: { en: "Sprint" },
    tab_weekly_mob: { en: "Wins" },
    tab_contract_mob: { en: "Promise" },

    hero_tag: { en: "Life Time Visualizer & Precision Calculator" },
    hero_title: { en: "How Much Time Do You Have Left?" },
    hero_note: { en: "Life in weeks" },
    hero_desc: { en: "We all think we have plenty of time, which is why we put off our dearest dreams for ‘one day’. When you see your whole life in weeks, you realize how precious every single week is." },
    control_title: { en: "Set Your Exact Timeline" },
    control_birth: { en: "Birth Year & Month" },
    control_lifespan: { en: "Target Lifespan (Years)" },
    control_parent_age: { en: "Parent Age" },
    control_visits: { en: "Visits Per Year" },
    stat_weeks_lived_lbl: { en: "Weeks Lived" },
    stat_weeks_lived_desc: { en: "of your life complete" },
    stat_weeks_left_lbl: { en: "Weeks Left" },
    stat_weeks_left_desc: { en: "Your golden opportunity" },
    stat_summers_left_lbl: { en: "Summer Weekends Left" },
    stat_summers_left_desc: { en: "Remaining summer weekends" },
    stat_parents_left_lbl: { en: "Days Left With Parents" },
    stat_parents_left_desc: { en: "Estimated moments left together" },
    grid_title: { en: "Your Life As A Grid Of Weeks" },
    grid_subtitle: { en: "One row = 1 year (52 weeks). One small square = 1 week." },
    legend_lived: { en: "Lived" },
    legend_logged: { en: "Logged event" },
    legend_this_week: { en: "This Week" },
    legend_remaining: { en: "Time Left" },
    footer_note: { en: "Remember: “Someday” is not a day of the week." },
    grid_tooltip_instruction: { en: "Hover or tap any square to view exact age and week status." },
    motivational_title: { en: "What are you waiting for?" },
    motivational_desc: { en: "“The trouble is, you think you have time.” Keep it in view, and take one small risk on a creative dream today." },
    motivational_btn: { en: "Browse Someday Vault" },

    vault_tag: { en: "The Wishlist" },
    vault_title: { en: "The Dreams We Only Think About, Never Start" },
    vault_desc: { en: "Curated dreams most people keep postponing. Pick one and start now." },
    vault_btn_custom: { en: "Add A Personal Dream" },
    vault_filter_all: { en: "All Dreams" },
    vault_filter_relationships: { en: "Relationships & Family" },
    vault_filter_creativity: { en: "Creativity & Skills" },
    vault_filter_adventure: { en: "Travel & Adventure" },
    vault_filter_legacy: { en: "Projects & Legacy" },
    cat_labels: {
        en: { relationships: "Relationships", creativity: "Creativity", adventure: "Adventure", legacy: "Projects", other: "Milestone" }
    },

    blueprint_tag: { en: "Action Blueprint Breakdown" },
    blueprint_title: { en: "Your Active Action Plans" },
    blueprint_desc: { en: "Big dreams intimidate us. We break down every dream into a 15-minute small first step." },
    blueprint_progress_lbl: { en: "Total Progress" },
    blueprint_empty_title: { en: "No Active Plan Yet" },
    blueprint_empty_desc: { en: "You haven't chosen any dream from the 'Someday Vault' yet. Visit the Vault to select one or add your own!" },
    blueprint_empty_btn: { en: "Go to Someday Vault" },

    sprint_tag: { en: "Micro-Action Sprint Engine" },
    sprint_title: { en: "15-Minute Quick Action Sprint" },
    sprint_desc: { en: "Destroy laziness and overthinking. Don't worry about the whole project, just focus on Step 1 for 15 minutes!" },
    sprint_target_lbl: { en: "What task are you focusing on right now?" },
    sprint_start_btn: { en: "Start 15-Min Sprint" },
    sprint_reset_btn: { en: "Reset" },
    sprint_ambient_btn: { en: "Focus Ambient Sound (Off)" },
    sprint_ambient_on: { en: "Focus Ambient Sound (On)" },
    sprint_motivation_quote: { en: "“Don't wait for motivation; action breeds motivation. 15 minutes of real work beats months of overthinking.”" },

    weekly_tag: { en: "This Week’s Goal & Wall of Wins" },
    weekly_title: { en: "This Week’s Target & My Past Wins" },
    weekly_desc: { en: "Big dreams are achieved week-on-week. Set your This Week goals, and when achieved, add them to your permanent Wall of Wins!" },
    weekly_total_wins_lbl: { en: "Total Wins Earned" },
    weekly_total_wins_sub: { en: "Milestones Logged" },
    weekly_left_title: { en: "What Will You Show This Week?" },
    weekly_left_badge: { en: "Active Target" },
    weekly_left_form_lbl: { en: "Weekly Event / Target Title" },
    weekly_left_form_day: { en: "Target Day / Date" },
    weekly_left_form_cat: { en: "Category" },
    weekly_left_form_btn: { en: "Set This Week’s Target" },
    weekly_right_title: { en: "Wall of Fame (My Wins & Past Events)" },
    weekly_right_btn: { en: "Add Past Win" },
    weekly_right_desc: { en: "See all the big and small wins you have earned in life. Whenever you feel demotivated, browse this gallery!" },

    contract_tag: { en: "True Commitment" },
    contract_title: { en: "A Contract With Your Future Self" },
    contract_desc: { en: "Write a letter to your future self today. A promise put in writing is a promise you come back to." },
    contract_date_lbl: { en: "Target Date:" },
    contract_promise_lbl: { en: "What is the one dream I commit to completing no matter what?" },
    contract_promise_placeholder: { en: "e.g., Record parents' life stories, solo travel, write a book..." },
    contract_message_lbl: { en: "Message / Note For Your Future Self:" },
    contract_message_placeholder: { en: "Dear Future Me, I am making this promise today because life is short and I want to live with no regrets..." },
    contract_sig_lbl: { en: "Sign Digitally Below:" },
    contract_clear_btn: { en: "Clear Signature" },
    contract_save_btn: { en: "Seal This Promise (Save)" },
    contract_list_lbl: { en: "Your Sealed Contracts" },

    custom_btn_add: { en: "Add New Dream" }
};

let currentLanguage = 'en';

function setLanguage() {
    const lang = 'en';
    currentLanguage = lang;
    localStorage.setItem(STORAGE_KEYS.lang, lang);

    // Update data-i18n items
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (TRANSLATIONS[key]) {
            el.innerText = TRANSLATIONS[key][lang] || TRANSLATIONS[key]['en'];
        }
    });

    // Update data-i18n-placeholder items
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (TRANSLATIONS[key]) {
            el.placeholder = TRANSLATIONS[key][lang] || TRANSLATIONS[key]['en'];
        }
    });

    // Refresh dynamic widgets
    updateLifeGrid();
    renderVaultItems();
    renderBlueprints();
    renderWeeklyTargets();
    renderPastAchievements();
    updateSprintSelect();
}

function getI18nText(key) {
    if (TRANSLATIONS[key]) {
        return TRANSLATIONS[key][currentLanguage] || TRANSLATIONS[key]['en'];
    }
    return key;
}

window.setLanguage = setLanguage;

function initTheme() {
    let savedTheme = localStorage.getItem('someday_theme');
    if (!savedTheme || savedTheme === 'light') {
        savedTheme = 'dark';
    }
    setTheme(savedTheme);
}

function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('someday_theme', theme);
    
    const sunIcon = document.getElementById('theme-icon-sun');
    const moonIcon = document.getElementById('theme-icon-moon');
    const themeLabel = document.getElementById('theme-text');
    
    if (sunIcon && moonIcon) {
        if (theme === 'dark') {
            sunIcon.classList.add('hidden');
            moonIcon.classList.remove('hidden');
            if (themeLabel) themeLabel.textContent = 'Dark';
        } else {
            sunIcon.classList.remove('hidden');
            moonIcon.classList.add('hidden');
            if (themeLabel) themeLabel.textContent = 'Light';
        }
    }
    
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
        metaTheme.setAttribute('content', theme === 'dark' ? '#080b12' : '#eef2f7');
    }
    
    if (sigCanvas && sigCtx) {
        sigCtx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--color-accent').trim() || '#818cf8';
    }
    
    refreshIcons();
}

function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    setTheme(next);
}

window.initTheme = initTheme;
window.setTheme = setTheme;
window.toggleTheme = toggleTheme;

// localStorage keys (single source of truth — must match AGENTS.md)
const STORAGE_KEYS = {
    blueprints: 'someday_blueprints',
    contracts: 'someday_contracts',
    weeklyTargets: 'someday_weekly_targets',
    pastAchievements: 'someday_past_achievements',
    lifeEvents: 'someday_life_events',
    birthdate: 'someday_birthdate',
    lifespan: 'someday_lifespan',
    parentAge: 'someday_parent_age',
    visitsYear: 'someday_visits_year',
    lang: 'someday_lang',
    theme: 'someday_theme'
};

// Safe JSON persistence: corrupt entries fall back to defaults instead of throwing
function loadJSON(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
        console.warn(`Corrupt localStorage entry "${key}", using default.`, e);
        return fallback;
    }
}

function saveJSON(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
    // Sheet DB: offline-first — push in background (debounced, skipped while applying remote pull)
    try { if (typeof scheduleSheetPush === 'function') scheduleSheetPush(); } catch (e) {}
}

// Lucide icons must be re-created after every DOM injection, or they render blank
function refreshIcons() {
    if (window.lucide) lucide.createIcons();
}

// Common success feedback: toast + chime, optionally with confetti
function celebrate(title, msg, withConfetti = true) {
    showToast(title, msg);
    playSuccessChime();
    if (withConfetti) triggerConfetti();
}

// Lucide icon name -> emoji fallback for native tooltips (no emoji font in canvas)
const LIFE_EVENT_EMOJI = {
    'graduation-cap': '🎓',
    'briefcase': '💼',
    'rocket': '🚀',
    'heart': '❤️',
    'plane': '✈️',
    'activity': '🏃',
    'star': '🌟'
};

function lifeEventEmoji(value) {
    return LIFE_EVENT_EMOJI[value] || value || '🌟';
}

// Global Application State
let activeBlueprints = loadJSON(STORAGE_KEYS.blueprints, []);
let savedContracts = loadJSON(STORAGE_KEYS.contracts, []);
let weeklyTargets = loadJSON(STORAGE_KEYS.weeklyTargets, [
    { id: 'wt-1', title: 'Send a thank-you message to an old mentor', day: 'Wednesday', emoji: 'heart', completed: false },
    { id: 'wt-2', title: 'Take a 30-minute phone-free walk in the park', day: 'Saturday', emoji: 'activity', completed: false }
]);
let pastAchievements = loadJSON(STORAGE_KEYS.pastAchievements, [
    { id: 'pa-1', title: 'Bought glasses for Dad with my first salary', date: '2023', badge: 'Heartwarming', note: 'His smile was priceless.' },
    { id: 'pa-2', title: 'Completed the 10km Walk Challenge', date: 'Last Month', badge: 'Overcame Fear', note: 'Thought I could not do it at first.' }
]);
let currentFilter = 'all';
let lifeGridEvents = loadJSON(STORAGE_KEYS.lifeEvents, {});

// Timer & Sound state
let sprintInterval = null;
let sprintTotalSeconds = 15 * 60;
let sprintSecondsLeft = 15 * 60;
let isSprintRunning = false;
let isAmbientPlaying = false;
let synthOscillator = null;

// Signature canvas state
let sigCanvas = null;
let sigCtx = null;
let isSigning = false;

// Toast hide timer (reset on every showToast so rapid toasts don't vanish early)
let toastTimeout = null;

// Valid tab ids for deep-linking
const VALID_TABS = ['reality', 'vault', 'blueprint', 'sprint', 'weekly', 'contract'];

window.addEventListener('DOMContentLoaded', () => {
    // Load timeline values from localStorage if they exist
    const savedBirthdate = localStorage.getItem('someday_birthdate');
    if (savedBirthdate) {
        const birthdateInput = document.getElementById('input-birthdate');
        if (birthdateInput) birthdateInput.value = savedBirthdate;
    }
    const savedLifespan = localStorage.getItem('someday_lifespan');
    if (savedLifespan) {
        const lifespanInput = document.getElementById('input-lifespan');
        if (lifespanInput) lifespanInput.value = savedLifespan;
    }
    const savedParentAge = localStorage.getItem('someday_parent_age');
    if (savedParentAge) {
        const parentAgeInput = document.getElementById('input-parent-age');
        if (parentAgeInput) parentAgeInput.value = savedParentAge;
    }
    const savedVisits = localStorage.getItem('someday_visits_year');
    if (savedVisits) {
        const visitsInput = document.getElementById('input-visits-year');
        if (visitsInput) visitsInput.value = savedVisits;
    }

    initTheme();
    refreshIcons();
    updateSprintTimerDisplay();

    setLanguage(currentLanguage);
    renderContractsList();
    initSignaturePad();
    try { initSheetSyncUI(); } catch (e) {}

    // UX: deep-link to tab via #hash (e.g. someday/#sprint)
    const initialTab = (window.location.hash || '').replace('#', '');
    if (VALID_TABS.includes(initialTab)) switchTab(initialTab);

    // the grid lights up once on arrival, never on every keystroke in the lifespan field
    setTimeout(sweepGrid, 260);

    // UX: ESC closes any open modal
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeLifeEventModal();
            closeCustomModal();
        }
    });

    // UX: click on modal backdrop closes it (clicks inside the panel are ignored)
    ['modal-life-event', 'modal-custom'].forEach(modalId => {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.addEventListener('mousedown', (e) => {
                if (e.target === modal) {
                    if (modalId === 'modal-life-event') closeLifeEventModal();
                    else closeCustomModal();
                }
            });
        }
    });
});

function switchTab(tabId) {
    if (!VALID_TABS.includes(tabId)) return;
    document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.nav-tab').forEach(btn => {
        btn.setAttribute('aria-selected', 'false');
    });
    document.querySelectorAll('.mob-tab').forEach(btn => {
        btn.setAttribute('aria-selected', 'false');
    });

    const target = document.getElementById(`tab-${tabId}`);
    if (target) {
        target.classList.add('active');
        target.classList.remove('is-entering');
        if (!prefersReducedMotion()) {
            void target.offsetWidth;
            target.classList.add('is-entering');
        }
    }
    if (tabId === 'reality') sweepGrid();

    const desktopBtn = document.getElementById(`tab-btn-${tabId}`);
    if (desktopBtn) desktopBtn.setAttribute('aria-selected', 'true');

    const mobBtn = document.getElementById(`mob-btn-${tabId}`);
    if (mobBtn) mobBtn.setAttribute('aria-selected', 'true');

    // UX: keep URL hash in sync so tabs are shareable + back-button friendly
    // (replaceState avoids the page jump that setting location.hash would cause)
    try {
        if ((window.location.hash || '') !== '#' + tabId) {
            history.replaceState(null, '', '#' + tabId);
        }
    } catch (e) { /* file:// or sandboxed iframe — ignore */ }

    // Fix the minor/miner signature size issue when the contract tab is activated
    if (tabId === 'contract') {
        resizeSignatureCanvas(true);
    }

    refreshIcons();
}

// Figures tick to their new value; motion is decoration, so reduced motion gets the plain number.
function setStatNumber(id, value) {
    const el = document.getElementById(id);
    if (!el) return;
    if (prefersReducedMotion()) { el.innerText = value.toLocaleString(); return; }

    const from = Number(String(el.innerText).replace(/[^0-9.]/g, '')) || 0;
    if (from === value) { el.innerText = value.toLocaleString(); return; }

    const start = performance.now();
    const step = (now) => {
        const t = Math.min(1, (now - start) / 420);
        const eased = 1 - Math.pow(1 - t, 3);
        el.innerText = Math.round(from + (value - from) * eased).toLocaleString();
        if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
}

function prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function sweepGrid() {
    const scroller = document.querySelector('.grid-scroll');
    if (!scroller || prefersReducedMotion()) return;
    scroller.classList.remove('is-sweeping');
    void scroller.offsetWidth;
    scroller.classList.add('is-sweeping');
}

function updateLifeGrid() {
    const birthDateVal = document.getElementById('input-birthdate').value || '1998-05';
    const lifespan = parseInt(document.getElementById('input-lifespan').value) || 80;
    const parentAge = parseInt(document.getElementById('input-parent-age').value) || 62;
    const visitsPerYear = parseInt(document.getElementById('input-visits-year').value) || 4;

    // Save inputs to localStorage so they persist across page refreshes.
    // NOTE: raw setItem (not saveJSON) — these are read back as plain strings
    // on load, and JSON-quoting would corrupt values like the birthdate.
    localStorage.setItem(STORAGE_KEYS.birthdate, birthDateVal);
    localStorage.setItem(STORAGE_KEYS.lifespan, lifespan);
    localStorage.setItem(STORAGE_KEYS.parentAge, parentAge);
    localStorage.setItem(STORAGE_KEYS.visitsYear, visitsPerYear);
    // Sheet DB: profile changed — background push (debounced inside)
    try { if (typeof scheduleSheetPush === 'function') scheduleSheetPush(); } catch (e) {}

    const [birthYear, birthMonth] = birthDateVal.split('-').map(Number);
    const now = new Date();

    // Precise calendar-based week calculations (accounting for exact days elapsed, leap years, etc.)
    const birthDate = new Date(birthYear, birthMonth - 1, 1);
    const msDiff = now.getTime() - birthDate.getTime();
    const livedWeeks = Math.max(0, Math.floor(msDiff / (7 * 24 * 60 * 60 * 1000)));

    const totalWeeks = lifespan * 52;
    const remainingWeeks = Math.max(0, totalWeeks - livedWeeks);
    const pctLived = Math.min(100, Math.round((livedWeeks / totalWeeks) * 100));

    const parentRemainingYears = Math.max(0, 85 - parentAge);
    const remainingParentVisits = Math.round(parentRemainingYears * visitsPerYear);
    const remainingSummers = Math.max(0, Math.floor((lifespan - (livedWeeks / 52))));

    setStatNumber('stat-weeks-lived', livedWeeks);
    document.getElementById('stat-pct-lived').innerText = `${pctLived}% ${getI18nText('stat_weeks_lived_desc')}`;
    const fillEl = document.getElementById('life-progress-fill');
    if (fillEl) fillEl.style.width = `${pctLived}%`;
    setStatNumber('stat-weeks-left', remainingWeeks);
    setStatNumber('stat-summers-left', remainingSummers);
    setStatNumber('stat-parent-visits', remainingParentVisits);

    const gridContainer = document.getElementById('life-grid');
    gridContainer.innerHTML = '';

    for (let yr = 0; yr < lifespan; yr++) {
        const yearRow = document.createElement('div');
        const currentYear = Math.floor(livedWeeks / 52);
        yearRow.className = 'year-row'
            + (yr % 10 === 0 ? ' is-decade' : '')
            + (yr === currentYear ? ' is-current' : '');

        const yearLabel = document.createElement('span');
        yearLabel.className = 'year-label';
        yearLabel.innerText = yr % 10 === 0 ? yr : '';
        yearRow.appendChild(yearLabel);

        const weeksRow = document.createElement('div');
        weeksRow.className = 'weeks-grid';

        for (let wk = 0; wk < 52; wk++) {
            const currentWeekIndex = (yr * 52) + wk;
            const sq = document.createElement('div');
            sq.className = 'week-square';

            if (currentWeekIndex < livedWeeks) {
                sq.classList.add('is-lived');
            } else if (currentWeekIndex === livedWeeks) {
                sq.classList.add('is-current');
            }

            // A logged milestone is the one thing the grid marks in the accent
            const lifeEvent = lifeGridEvents[currentWeekIndex];
            if (lifeEvent) {
                sq.classList.add('is-logged');
                if (lifeEvent.category) sq.classList.add(`cat-${lifeEvent.category}`);
            }

            // Calculate exact calendar date range
            const dateRange = getWeekDateRange(birthDateVal, currentWeekIndex);
            
            let statusText = '';
            if (currentWeekIndex < livedWeeks) {
                statusText = currentLanguage === 'en' ? 'Past week' : 'Past week';
            } else if (currentWeekIndex === livedWeeks) {
                statusText = currentLanguage === 'en' ? 'Current week' : 'Current week';
            } else {
                statusText = currentLanguage === 'en' ? 'Future week' : 'Future week';
            }

            const ageLabelText = currentLanguage === 'en' ? 'Age' : 'Age';
            const yearsLabelText = currentLanguage === 'en' ? 'Years' : 'Years';
            const weekLabelText = currentLanguage === 'en' ? 'Week' : 'Week';

            // Native Browser Hover Tooltip (shows up right at cursor)
            let nativeTooltip = `${ageLabelText}: ${yr} ${yearsLabelText} (${weekLabelText} ${wk + 1}/52) [${dateRange}], ${statusText}`;
            if (lifeEvent) {
                const eventLabelPrefix = currentLanguage === 'en' ? 'Event' : 'Event';
                nativeTooltip += `\n${eventLabelPrefix}: ${lifeEventEmoji(lifeEvent.emoji)} ${lifeEvent.title}`;
                if (lifeEvent.note) {
                    const noteLabelPrefix = currentLanguage === 'en' ? 'Note' : 'Note';
                    nativeTooltip += `\n${noteLabelPrefix}: ${lifeEvent.note}`;
                }
            }
            sq.title = nativeTooltip;

            // Also update the bottom panel tooltip detail on mouseenter
            sq.addEventListener('mouseenter', () => {
                let tooltipText = `${ageLabelText}: ${yr} ${yearsLabelText} (${weekLabelText} ${wk + 1}/52) [${dateRange}], ${statusText}`;
                if (lifeEvent) {
                    const eventLabelPrefix = currentLanguage === 'en' ? 'Event' : 'Event';
                    tooltipText += ` | ${eventLabelPrefix}: ${lifeEventEmoji(lifeEvent.emoji)} ${lifeEvent.title}`;
                }
                document.getElementById('tooltip-detail').innerText = tooltipText;
            });

            sq.addEventListener('click', () => {
                openLifeEventModal(currentWeekIndex, birthDateVal);
            });

            weeksRow.appendChild(sq);
        }

        yearRow.appendChild(weeksRow);
        gridContainer.appendChild(yearRow);
    }

    // resting readout for the grid: the week you are in, even with nothing hovered
    const nowAge = Math.floor(livedWeeks / 52);
    const nowWeek = (livedWeeks % 52) + 1;
    const nowAgeLbl = currentLanguage === 'en' ? 'Age' : 'Age';
    const nowWeekLbl = currentLanguage === 'en' ? 'week' : 'week';
    const nowRange = getWeekDateRange(birthDateVal, livedWeeks);
    document.getElementById('tooltip-detail').innerText =
        `${nowAgeLbl} ${nowAge} · ${nowWeekLbl} ${nowWeek}/52 · ${nowRange}`;
}

const VAULT_MARKS = { relationships: 'heart', creativity: 'music', adventure: 'plane', legacy: 'briefcase', other: 'star' };
const CATEGORY_IMAGES = {
    relationships: 'assets/img/cat-relationships.jpg',
    creativity: 'assets/img/cat-creativity.jpg',
    adventure: 'assets/img/cat-adventure.jpg',
    legacy: 'assets/img/cat-legacy.jpg',
    other: 'assets/img/cat-legacy.jpg'
};

function getCategoryImage(cat) {
    return CATEGORY_IMAGES[cat] || CATEGORY_IMAGES.legacy;
}

function renderVaultItems() {
    const container = document.getElementById('vault-grid');
    if (!container) return;
    container.innerHTML = '';

    const filtered = currentFilter === 'all' 
        ? CURATED_VAULT 
        : CURATED_VAULT.filter(item => item.category === currentFilter);

    filtered.forEach(item => {
        const title = typeof item.title === 'object' ? item.title[currentLanguage] : item.title;
        const description = typeof item.description === 'object' ? item.description[currentLanguage] : item.description;
        const impact = typeof item.impact === 'object' ? item.impact[currentLanguage] : item.impact;
        const timeframe = typeof item.timeframe === 'object' ? item.timeframe[currentLanguage] : item.timeframe;

        const isAlreadyAdopted = activeBlueprints.some(b => b.title === title || b.vaultId === item.id);

        const card = document.createElement('div');
        card.className = 'record';

        const benefitLabel = 'Benefit';
        const buttonText = isAlreadyAdopted ? 'Plan already added' : 'Start this plan';

        card.innerHTML = `
            <div class="record__media">
                <img src="${getCategoryImage(item.category)}" alt="" loading="lazy" class="record__thumb">
            </div>
            <div>
                <h3 class="record__title">
                    <span class="record__mark cat-${item.category}"><i data-lucide="${VAULT_MARKS[item.category] || 'star'}" class="icon"></i></span>
                    ${title}
                </h3>
                <p class="record__meta">
                    <span class="cat cat-${item.category}">${getCategoryLabel(item.category)}</span>
                    <span>${timeframe}</span>
                    <span>${benefitLabel}: ${impact}</span>
                </p>
                <p class="record__desc">${description}</p>
            </div>

            <div class="record__action">
                <button type="button" onclick="adoptVaultItem('${item.id}')" ${isAlreadyAdopted ? 'disabled' : ''} class="btn btn--line">
                    <i data-lucide="${isAlreadyAdopted ? 'check' : 'plus'}" class="icon"></i>
                    ${buttonText}
                </button>
            </div>
        `;

        container.appendChild(card);
    });

    if (filtered.length === 0) {
        container.innerHTML = `<p class="record record--empty">No dreams in this category yet. Add your own.</p>`;
    }

    refreshIcons();
}

function getCategoryLabel(cat) {
    const labels = TRANSLATIONS.cat_labels;
    return (labels && labels[currentLanguage] && labels[currentLanguage][cat]) || cat;
}

function filterVault(cat, evt) {
    currentFilter = cat;
    document.querySelectorAll('.vault-filter').forEach(btn => btn.classList.remove('is-active'));
    if (evt && evt.currentTarget) evt.currentTarget.classList.add('is-active');
    renderVaultItems();
}

function adoptVaultItem(id) {
    const item = CURATED_VAULT.find(v => v.id === id);
    if (!item) return;

    const title = item.title.en;
    if (activeBlueprints.some(b => b.vaultId === item.id || b.title === title)) return;

    const newBlueprint = {
        id: 'bp-' + Date.now(),
        vaultId: item.id,
        title: title,
        category: item.category,
        timeframe: item.timeframe.en,
        steps: item.steps.en.map((s, idx) => ({
            id: idx,
            title: s,
            completed: false,
            isFirstStep: idx === 0
        })),
        createdAt: new Date().toLocaleDateString()
    };

    activeBlueprints.push(newBlueprint);
    saveBlueprintsToStorage();
    renderVaultItems();
    renderBlueprints();
    updateSprintSelect();

    const adoptedTitle = item.title.en;
    const toastTitle = 'Plan Adopted!';
    const toastDesc = `"${adoptedTitle}" has been added to your Active Plans.`;
    celebrate(toastTitle, toastDesc, false);

    switchTab('blueprint');
}

function renderBlueprints() {
    const emptyState = document.getElementById('blueprint-empty');
    const listContainer = document.getElementById('blueprint-list');
    const badge = document.getElementById('active-badge');

    if (!emptyState || !listContainer) return;

    if (activeBlueprints.length === 0) {
        emptyState.style.display = 'block';
        listContainer.innerHTML = '';
        if (badge) badge.classList.add('hidden');
        updateOverallProgress(0, 0);
        return;
    }

    emptyState.style.display = 'none';
    if (badge) {
        badge.classList.remove('hidden');
        badge.innerText = activeBlueprints.length;
    }

    listContainer.innerHTML = '';

    let totalStepsAll = 0;
    let totalDoneAll = 0;

    activeBlueprints.forEach(bp => {
        const vaultItem = CURATED_VAULT.find(v => v.id === bp.vaultId);
        const displayTitle = vaultItem ? vaultItem.title[currentLanguage] : bp.title;

        const totalSteps = bp.steps.length;
        const completedSteps = bp.steps.filter(s => s.completed).length;
        totalStepsAll += totalSteps;
        totalDoneAll += completedSteps;

        const pct = Math.round((completedSteps / totalSteps) * 100);

        const card = document.createElement('div');
        card.className = 'plan';

        const createdLabel = 'Created';
        const completedLabel = 'completed';
        const actionLabel = 'Action steps';
        const phaseLabel = 'Phase';

        let stepsHtml = bp.steps.map((step, idx) => {
            const stepTitle = vaultItem ? (vaultItem.steps[currentLanguage] ? vaultItem.steps[currentLanguage][idx] : step.title) : step.title;
            const stepBadge = step.isFirstStep 
                ? (currentLanguage === 'en' ? 'Step 1, 15 min jumpstart' : 'Step 1, 15 min jumpstart')
                : `${phaseLabel} ${idx + 1}`;

            return `
                <div role="button" tabindex="0" aria-pressed="${step.completed}" onclick="toggleStep('${bp.id}', ${idx})" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();toggleStep('${bp.id}', ${idx})}" class="step${step.completed ? ' is-done' : ''}${step.isFirstStep ? ' is-first' : ''}">
                    <span class="step__box"><i data-lucide="check" class="icon"></i></span>
                    <div>
                        ${step.isFirstStep ? `<span class="step__tag">${stepBadge}</span>` : `<span class="step__num">${stepBadge}</span>`}
                        <p class="step__label">${stepTitle}</p>
                    </div>
                    ${step.isFirstStep && !step.completed ? `
                        <button type="button" onclick="event.stopPropagation(); launchSprintForStepById('${bp.id}', ${idx})" class="btn btn--line">
                            <i data-lucide="zap" class="icon"></i>Sprint
                        </button>
                    ` : ''}
                </div>
            `;
        }).join('');

        card.innerHTML = `
            <div class="plan__head">
                <div class="plan__identity">
                    <img src="${getCategoryImage(bp.category)}" alt="" loading="lazy" class="plan__thumb">
                    <div>
                        <h3 class="plan__title">${displayTitle}</h3>
                        <p class="plan__sub">
                            <span class="cat cat-${bp.category}">${getCategoryLabel(bp.category)}</span>
                            <span>${createdLabel} ${bp.createdAt}</span>
                        </p>
                    </div>
                </div>

                <div class="plan__figures">
                    <span class="plan__pct num">${pct}%</span>
                    <span class="muted num">${completedSteps}/${totalSteps} ${completedLabel}</span>
                    <button type="button" onclick="deleteBlueprint('${bp.id}')" aria-label="Delete plan" class="btn btn--quiet">
                        <i data-lucide="trash-2" class="icon"></i>
                    </button>
                </div>
            </div>

            <div class="steps">
                <span class="plan__sub">${actionLabel}</span>
                ${stepsHtml}
            </div>
        `;

        listContainer.appendChild(card);
    });

    updateOverallProgress(totalDoneAll, totalStepsAll);
    refreshIcons();
}

function toggleStep(bpId, stepIdx) {
    const bp = activeBlueprints.find(b => b.id === bpId);
    if (!bp) return;

    bp.steps[stepIdx].completed = !bp.steps[stepIdx].completed;
    saveBlueprintsToStorage();
    renderBlueprints();

    if (bp.steps[stepIdx].completed) {
        celebrate('Well Done!', 'Great job! You beat procrastination.');
    }
}

function deleteBlueprint(bpId) {
    activeBlueprints = activeBlueprints.filter(b => b.id !== bpId);
    saveBlueprintsToStorage();
    renderVaultItems();
    renderBlueprints();
    updateSprintSelect();
    showToast('Plan Removed', 'Item has been removed from your active plans.');
}

function saveBlueprintsToStorage() {
    saveJSON(STORAGE_KEYS.blueprints, activeBlueprints);
}

function updateOverallProgress(done, total) {
    const stats = document.getElementById('blueprint-stats');
    const circle = document.getElementById('progress-circle');
    if (stats) stats.innerText = `${done} of ${total} Steps Done`;
    const pct = total === 0 ? 0 : Math.round((done / total) * 100);
    if (circle) circle.innerText = `${pct}%`;
}

function toggleSprintTimer() {
    if (isSprintRunning) {
        pauseSprintTimer();
    } else {
        startSprintTimer();
    }
}

function startSprintTimer() {
    isSprintRunning = true;
    document.getElementById('sprint-start-btn').innerHTML = `<i data-lucide="pause" class="icon"></i> Pause sprint`;
    document.getElementById('sprint-status-label').innerText = 'Stay Focused! 15-Min Action!';

    sprintInterval = setInterval(() => {
        if (sprintSecondsLeft > 0) {
            sprintSecondsLeft--;
            updateSprintTimerDisplay();
        } else {
            pauseSprintTimer();
            triggerConfetti();
            playSprintFinishChime();
            showToast('Sprint Complete!', '15 minutes of real focused work done!');
            document.getElementById('sprint-status-label').innerText = 'Congratulations, sprint complete!';
        }
    }, 1000);

    refreshIcons();
}

function pauseSprintTimer() {
    isSprintRunning = false;
    clearInterval(sprintInterval);
    document.getElementById('sprint-start-btn').innerHTML = `<i data-lucide="play" class="icon"></i> Resume sprint`;
    document.getElementById('sprint-status-label').innerText = 'Sprint paused';
    refreshIcons();
}

function resetSprintTimer() {
    pauseSprintTimer();
    sprintSecondsLeft = 15 * 60;
    updateSprintTimerDisplay();
    document.getElementById('sprint-start-btn').innerHTML = `<i data-lucide="play" class="icon"></i> Start 15-Min Sprint`;
    document.getElementById('sprint-status-label').innerText = 'Ready? Press Play!';
    refreshIcons();
}

function updateSprintTimerDisplay() {
    const mins = Math.floor(sprintSecondsLeft / 60);
    const secs = sprintSecondsLeft % 60;
    const display = document.getElementById('sprint-timer-display');
    if (display) {
        display.innerText = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }

    // Radial progress ring calculation
    const ring = document.getElementById('timer-progress-ring');
    if (ring) {
        const totalDash = 263.89; // 2 * PI * 42
        // the arc fills as the sprint runs, so 15:00 rests as an empty dial
        ring.style.strokeDashoffset = (sprintSecondsLeft / sprintTotalSeconds) * totalDash;
    }
}

function updateSprintSelect() {
    const select = document.getElementById('sprint-target-select');
    if (!select) return;

    const generalText = currentLanguage === 'en' ? 'General 15-Minute Friction Buster' : 'General 15-Minute Friction Buster';
    select.innerHTML = `<option value="General Focus Sprint">${generalText}</option>`;

    activeBlueprints.forEach(bp => {
        const uncompleted = bp.steps.find(s => !s.completed);
        if (uncompleted) {
            const vaultItem = CURATED_VAULT.find(v => v.id === bp.vaultId);
            const bpTitle = vaultItem ? vaultItem.title[currentLanguage] : bp.title;
            
            let stepTitle = uncompleted.title;
            if (vaultItem) {
                const localizedStepsList = vaultItem.steps[currentLanguage] || vaultItem.steps['en'];
                const stepIdx = bp.steps.indexOf(uncompleted);
                stepTitle = localizedStepsList[stepIdx] || uncompleted.title;
            }

            const opt = document.createElement('option');
            opt.value = `${bp.title}: ${uncompleted.title}`;
            opt.innerText = `${bpTitle}, ${stepTitle}`;
            select.appendChild(opt);
        }
    });
}

function launchSprintForStepById(bpId, stepIdx) {
    const bp = activeBlueprints.find(b => b.id === bpId);
    if (!bp) return;
    const vaultItem = CURATED_VAULT.find(v => v.id === bp.vaultId);
    const bpTitle = vaultItem ? vaultItem.title.en : bp.title;
    const stepObj = bp.steps[stepIdx];
    const stepTitle = vaultItem && vaultItem.steps && vaultItem.steps.en
        ? (vaultItem.steps.en[stepIdx] || (stepObj && stepObj.title) || '')
        : ((stepObj && stepObj.title) || '');
    launchSprintForStep(bpTitle, stepTitle);
}

function launchSprintForStep(bpTitle, stepTitle) {
    switchTab('sprint');
    const select = document.getElementById('sprint-target-select');
    if (!select) return;
    const val = `${bpTitle}: ${stepTitle}`;
    
    let found = false;
    for (let i = 0; i < select.options.length; i++) {
        if (select.options[i].value === val) {
            select.selectedIndex = i;
            found = true;
            break;
        }
    }
    if (!found) {
        const opt = document.createElement('option');
        opt.value = val;
        opt.innerText = `${bpTitle}, ${stepTitle}`;
        select.appendChild(opt);
        select.value = val;
    }
}

function renderWeeklyTargets() {
    const container = document.getElementById('weekly-targets-list');
    if (!container) return;
    container.innerHTML = '';

    if (weeklyTargets.length === 0) {
        container.innerHTML = `<p class="list-empty">No weekly targets set yet. Add one using the form!</p>`;
        return;
    }

    weeklyTargets.forEach(wt => {
        const item = document.createElement('div');
        item.className = 'list-item';

        item.innerHTML = `
            <div class="list-item__main">
                <i data-lucide="${wt.emoji || 'target'}" class="icon"></i>
                <div>
                    <p class="list-item__title">${wt.title}</p>
                    <p class="list-item__meta">${wt.day}</p>
                </div>
            </div>

            <div class="list-item__actions">
                <button type="button" onclick="completeWeeklyTarget('${wt.id}')" class="btn btn--quiet">
                    <i data-lucide="check" class="icon"></i>Win log
                </button>
                <button type="button" onclick="deleteWeeklyTarget('${wt.id}')" aria-label="Delete target" class="btn btn--quiet">
                    <i data-lucide="x" class="icon"></i>
                </button>
            </div>
        `;

        container.appendChild(item);
    });

    refreshIcons();
}

function handleWeeklyTargetSubmit(e) {
    e.preventDefault();
    const titleInput = document.getElementById('weekly-target-title');
    const dayInput = document.getElementById('weekly-target-day');
    const emojiInput = document.getElementById('weekly-target-emoji');

    if (!titleInput || !titleInput.value.trim()) return;

    const newTarget = {
        id: 'wt-' + Date.now(),
        title: titleInput.value.trim(),
        day: dayInput ? dayInput.value : 'Today',
        emoji: emojiInput ? emojiInput.value : 'target',
        completed: false
    };

    weeklyTargets.push(newTarget);
    saveJSON(STORAGE_KEYS.weeklyTargets, weeklyTargets);
    titleInput.value = '';

    // UX: keep focus in the input for rapid week-planning
    titleInput.focus();

    renderWeeklyTargets();
    celebrate('Weekly Target Set!', `"${newTarget.title}" added to your focus list.`, false);
}

function completeWeeklyTarget(id) {
    const wt = weeklyTargets.find(t => t.id === id);
    if (!wt) return;

    const newAchievement = {
        id: 'pa-' + Date.now(),
        title: wt.title,
        date: `This Week (${wt.day})`,
        badge: 'Weekly Win',
        note: 'Set this week and successfully completed!'
    };

    pastAchievements.unshift(newAchievement);
    saveJSON(STORAGE_KEYS.pastAchievements, pastAchievements);

    weeklyTargets = weeklyTargets.filter(t => t.id !== id);
    saveJSON(STORAGE_KEYS.weeklyTargets, weeklyTargets);

    renderWeeklyTargets();
    renderPastAchievements();

    celebrate('Win Earned!', `"${wt.title}" has been added to your Wall of Wins!`);
}

function deleteWeeklyTarget(id) {
    weeklyTargets = weeklyTargets.filter(t => t.id !== id);
    saveJSON(STORAGE_KEYS.weeklyTargets, weeklyTargets);
    renderWeeklyTargets();
}

function toggleAddPastModal() {
    const form = document.getElementById('past-win-form');
    if (form) form.classList.toggle('hidden');
}

function handlePastAchievementSubmit(e) {
    e.preventDefault();
    const titleInput = document.getElementById('past-win-title');
    const dateInput = document.getElementById('past-win-date');
    const badgeInput = document.getElementById('past-win-badge');
    const noteInput = document.getElementById('past-win-note');

    if (!titleInput || !titleInput.value.trim()) return;

    const title = titleInput.value.trim();
    const date = (dateInput && dateInput.value.trim()) || 'Past Win';
    const badge = badgeInput ? badgeInput.value : '🏆 Major Milestone';
    const note = (noteInput && noteInput.value.trim()) || '';

    const newAchievement = {
        id: 'pa-' + Date.now(),
        title: title,
        date: date,
        badge: badge,
        note: note
    };

    pastAchievements.unshift(newAchievement);
    saveJSON(STORAGE_KEYS.pastAchievements, pastAchievements);

    titleInput.value = '';
    if (noteInput) noteInput.value = '';
    toggleAddPastModal();

    renderPastAchievements();
    celebrate('Win Saved!', `"${title}" added to your Wall of Wins.`);
}

function renderPastAchievements() {
    const container = document.getElementById('past-achievements-list');
    const countLabel = document.getElementById('total-achievements-count');

    if (countLabel) countLabel.innerText = pastAchievements.length;
    if (!container) return;

    container.innerHTML = '';

    if (pastAchievements.length === 0) {
        container.innerHTML = `<p class="list-empty">No past wins logged yet. Add your first win!</p>`;
        return;
    }

    pastAchievements.forEach(pa => {
        const card = document.createElement('div');
        card.className = 'list-item';

        let iconName = 'award';
        const badgeText = (pa.badge || 'Milestone').replace(/^[^\p{L}\p{N}]+/u, '');
        if (badgeText.includes('Milestone')) iconName = 'trophy';
        else if (badgeText.includes('Pride')) iconName = 'star';
        else if (badgeText.includes('Heart')) iconName = 'heart';
        else if (badgeText.includes('Fear')) iconName = 'shield';

        card.innerHTML = `
            <div class="list-item__main">
                <i data-lucide="${iconName}" class="icon"></i>
                <div>
                    <p class="list-item__title">${pa.title}</p>
                    <p class="list-item__meta">${badgeText}${pa.date ? ', ' + pa.date : ''}</p>
                    ${pa.note ? `<p class="list-item__meta">${pa.note}</p>` : ''}
                </div>
            </div>

            <button type="button" onclick="deletePastAchievement('${pa.id}')" aria-label="Delete win" class="btn btn--quiet">
                <i data-lucide="trash-2" class="icon"></i>
            </button>
        `;

        container.appendChild(card);
    });

    refreshIcons();
}

function deletePastAchievement(id) {
    pastAchievements = pastAchievements.filter(p => p.id !== id);
    saveJSON(STORAGE_KEYS.pastAchievements, pastAchievements);
    renderPastAchievements();
}

function initSignaturePad() {
    sigCanvas = document.getElementById('signature-pad');
    if (!sigCanvas) return;
    
    sigCtx = sigCanvas.getContext('2d');

    sigCanvas.addEventListener('mousedown', startSig);
    sigCanvas.addEventListener('mousemove', drawSig);
    sigCanvas.addEventListener('mouseup', endSig);
    // UX: leaving the canvas mid-stroke must end the stroke, or the next
    // mouseenter draws a stray line across the pad
    sigCanvas.addEventListener('mouseleave', endSig);

    sigCanvas.addEventListener('touchstart', (e) => { e.preventDefault(); startSig(e.touches[0]); });
    sigCanvas.addEventListener('touchmove', (e) => { e.preventDefault(); drawSig(e.touches[0]); });
    sigCanvas.addEventListener('touchend', endSig);

    // Initial resize call (only works if tab is already active/displayed, else width=0)
    resizeSignatureCanvas();

    const future = new Date();
    future.setMonth(future.getMonth() + 6);
    const dateInput = document.getElementById('contract-date');
    if (dateInput) dateInput.value = future.toISOString().split('T')[0];
}

function resizeSignatureCanvas(force = false) {
    if (sigCanvas && (sigCanvas.width === 0 || sigCanvas.height === 0 || force)) {
        if (sigCanvas.offsetWidth > 0) {
            sigCanvas.width = sigCanvas.offsetWidth;
            sigCanvas.height = sigCanvas.offsetHeight;
            
            // Reapply drawing settings because resizing the canvas clears its configuration
            sigCtx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--color-accent').trim() || 'rgb(207, 238, 75)';
            sigCtx.lineWidth = 2.5;
            sigCtx.lineCap = 'round';
        }
    }
}

function startSig(e) {
    isSigning = true;
    const rect = sigCanvas.getBoundingClientRect();
    sigCtx.beginPath();
    sigCtx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
}

function drawSig(e) {
    if (!isSigning) return;
    const rect = sigCanvas.getBoundingClientRect();
    sigCtx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
    sigCtx.stroke();
}

function endSig() {
    isSigning = false;
}

function clearSignature() {
    if (sigCtx && sigCanvas) {
        sigCtx.clearRect(0, 0, sigCanvas.width, sigCanvas.height);
    }
}

function saveContract() {
    const date = document.getElementById('contract-date').value;
    const promise = document.getElementById('contract-promise').value;
    const message = document.getElementById('contract-message').value;

    if (!promise || !message) {
        showToast('Warning', 'Please complete both your promise and message.');
        return;
    }

    const newContract = {
        id: 'contract-' + Date.now(),
        targetDate: date,
        promise: promise,
        message: message,
        sealedAt: new Date().toLocaleDateString()
    };

    savedContracts.push(newContract);
    saveJSON(STORAGE_KEYS.contracts, savedContracts);
    renderContractsList();
    clearSignature();

    document.getElementById('contract-promise').value = '';
    document.getElementById('contract-message').value = '';

    celebrate('Promise Sealed!', 'Your contract has been saved to your local vault.');
}

function renderContractsList() {
    const container = document.getElementById('contracts-list');
    if (!container) return;
    container.innerHTML = '';

    if (savedContracts.length === 0) {
        container.innerHTML = `<p class="list-empty">No contracts sealed yet. Write your promise above.</p>`;
        return;
    }

    savedContracts.forEach(c => {
        const card = document.createElement('div');
        card.className = 'sealed__item';

        card.innerHTML = `
            <img src="assets/img/contract-seal.jpg" alt="" loading="lazy" class="sealed__seal">
            <div>
                <p class="sealed__meta">
                    <span>Target ${c.targetDate}</span>
                    <span>Sealed ${c.sealedAt}</span>
                </p>
                <p class="sealed__promise">${c.promise}</p>
                <p class="sealed__message">${c.message}</p>
            </div>
        `;

        container.appendChild(card);
    });
}

function openCustomModal() {
    const modal = document.getElementById('modal-custom');
    if (modal) modal.classList.remove('hidden');

    // UX: move focus into the modal for keyboard users
    setTimeout(() => {
        const titleInput = document.getElementById('custom-title');
        if (titleInput) titleInput.focus();
    }, 50);
}

function closeCustomModal() {
    const modal = document.getElementById('modal-custom');
    if (modal) modal.classList.add('hidden');
}

function handleCustomDreamSubmit(e) {
    e.preventDefault();
    const title = document.getElementById('custom-title').value;
    const category = document.getElementById('custom-category').value;
    const timeframe = document.getElementById('custom-timeframe').value;
    const step1 = document.getElementById('custom-step1').value;
    const step2 = document.getElementById('custom-step2').value;

    const newBp = {
        id: 'bp-' + Date.now(),
        title: title,
        category: category,
        timeframe: timeframe,
        steps: [
            { id: 0, title: step1, completed: false, isFirstStep: true },
            { id: 1, title: step2, completed: false, isFirstStep: false },
            { id: 2, title: 'Complete the main milestone', completed: false, isFirstStep: false },
            { id: 3, title: 'Celebrate your win!', completed: false, isFirstStep: false }
        ],
        createdAt: new Date().toLocaleDateString()
    };

    activeBlueprints.push(newBp);
    saveBlueprintsToStorage();
    renderBlueprints();
    updateSprintSelect();
    closeCustomModal();
    // UX: reset the form so the next dream starts blank
    const form = document.getElementById('custom-dream-form');
    if (form) form.reset();
    celebrate('New Dream Added!', `Your action plan for "${title}" is ready.`, false);

    switchTab('blueprint');
}

function toggleAmbientSound() {
    if (!isAmbientPlaying) {
        try {
            if (window.Tone) {
                Tone.start();
                if (!synthOscillator) {
                    synthOscillator = new Tone.PolySynth(Tone.Synth, {
                        oscillator: { type: "sine" },
                        envelope: { attack: 2, decay: 3, sustain: 0.8, release: 4 }
                    }).toDestination();
                }
                synthOscillator.volume.value = -18;
                synthOscillator.triggerAttack(["D3", "A3", "F#4"]);
            }

            isAmbientPlaying = true;
            const legacyLabel = document.getElementById('ambient-sound-text');
            if (legacyLabel) legacyLabel.innerText = 'Focus Ambient Sound (Playing)';
            const legacyBtn = document.getElementById('sound-ambient-btn');
            if (legacyBtn) legacyBtn.classList.add('border-amber-500/50', 'text-amber-300');
        } catch(e) {
            console.log("Audio synth error", e);
        }
    } else {
        if (synthOscillator) {
            synthOscillator.releaseAll();
        }
        isAmbientPlaying = false;
        const legacyLabelOff = document.getElementById('ambient-sound-text');
        if (legacyLabelOff) legacyLabelOff.innerText = 'Focus Ambient Sound (Off)';
        const legacyBtnOff = document.getElementById('sound-ambient-btn');
        if (legacyBtnOff) legacyBtnOff.classList.remove('border-amber-500/50', 'text-amber-300');
    }
}

function toggleSprintAmbientSynth() {
    // Wired to #sprint-ambient-btn in the sprint tab
    const btn = document.getElementById('sprint-ambient-btn');
    if (!isAmbientPlaying) {
        try {
            if (window.Tone) {
                Tone.start();
                if (!synthOscillator) {
                    synthOscillator = new Tone.PolySynth(Tone.Synth, {
                        oscillator: { type: "sine" },
                        envelope: { attack: 2, decay: 3, sustain: 0.8, release: 4 }
                    }).toDestination();
                }
                synthOscillator.volume.value = -18;
                synthOscillator.triggerAttack(["D3", "A3", "F#4"]);
            }

            isAmbientPlaying = true;
            setAmbientUi();
        } catch(e) {
            console.log("Audio synth error", e);
        }
    } else {
        if (synthOscillator) {
            synthOscillator.releaseAll();
        }
        isAmbientPlaying = false;
        setAmbientUi();
    }
}

// One place for the sound button's state: aria-pressed, its colour and its label in both languages
function setAmbientUi() {
    const btn = document.getElementById('sprint-ambient-btn');
    if (!btn) return;
    btn.setAttribute('aria-pressed', String(isAmbientPlaying));
    btn.classList.toggle('is-on', isAmbientPlaying);
    const label = btn.querySelector('[data-i18n]');
    if (!label) return;
    const key = isAmbientPlaying ? 'sprint_ambient_on' : 'sprint_ambient_btn';
    label.setAttribute('data-i18n', key);
    label.innerText = getI18nText(key);
}

function playSuccessChime() {
    try {
        if (window.Tone) {
            Tone.start();
            const synth = new Tone.Synth().toDestination();
            synth.volume.value = -10;
            const now = Tone.now() + 0.01;
            synth.triggerAttackRelease("C5", "8n", now);
            synth.triggerAttackRelease("E5", "8n", now + 0.1);
            synth.triggerAttackRelease("G5", "8n", now + 0.2);
            setTimeout(() => { try { synth.dispose(); } catch(e) {} }, 1000);
        }
    } catch(e) {}
}

function playSprintFinishChime() {
    try {
        if (window.Tone) {
            Tone.start();
            const synth = new Tone.PolySynth().toDestination();
            synth.triggerAttackRelease(["C4", "E4", "G4", "C5"], "2n");
        }
    } catch(e) {}
}

// Global hook to attach to window objects so onclick="..." handles can reach them
window.switchTab = switchTab;
window.updateLifeGrid = updateLifeGrid;
window.renderVaultItems = renderVaultItems;
window.getCategoryLabel = getCategoryLabel;
window.filterVault = filterVault;
window.adoptVaultItem = adoptVaultItem;
window.renderBlueprints = renderBlueprints;
window.toggleStep = toggleStep;
window.deleteBlueprint = deleteBlueprint;
window.saveBlueprintsToStorage = saveBlueprintsToStorage;
window.updateOverallProgress = updateOverallProgress;
window.toggleSprintTimer = toggleSprintTimer;
window.startSprintTimer = startSprintTimer;
window.pauseSprintTimer = pauseSprintTimer;
window.resetSprintTimer = resetSprintTimer;
window.updateSprintTimerDisplay = updateSprintTimerDisplay;
window.updateSprintSelect = updateSprintSelect;
window.launchSprintForStep = launchSprintForStep;
window.launchSprintForStepById = launchSprintForStepById;
window.renderWeeklyTargets = renderWeeklyTargets;
window.handleWeeklyTargetSubmit = handleWeeklyTargetSubmit;
window.completeWeeklyTarget = completeWeeklyTarget;
window.deleteWeeklyTarget = deleteWeeklyTarget;
window.toggleAddPastModal = toggleAddPastModal;
window.handlePastAchievementSubmit = handlePastAchievementSubmit;
window.renderPastAchievements = renderPastAchievements;
window.deletePastAchievement = deletePastAchievement;
window.initSignaturePad = initSignaturePad;
window.resizeSignatureCanvas = resizeSignatureCanvas;
window.startSig = startSig;
window.drawSig = drawSig;
window.endSig = endSig;
window.clearSignature = clearSignature;
window.saveContract = saveContract;
window.renderContractsList = renderContractsList;
window.openCustomModal = openCustomModal;
window.closeCustomModal = closeCustomModal;
window.handleCustomDreamSubmit = handleCustomDreamSubmit;
window.toggleAmbientSound = toggleAmbientSound;
window.toggleSprintAmbientSynth = toggleSprintAmbientSynth;
window.playSuccessChime = playSuccessChime;
window.playSprintFinishChime = playSprintFinishChime;
window.triggerConfetti = triggerConfetti;
window.showToast = showToast;
window.refreshIcons = refreshIcons;
window.celebrate = celebrate;
window.saveJSON = saveJSON;
window.loadJSON = loadJSON;
window.lifeEventEmoji = lifeEventEmoji;

// Global life grid event handlers
window.openLifeEventModal = openLifeEventModal;
window.closeLifeEventModal = closeLifeEventModal;
window.handleLifeEventSubmit = handleLifeEventSubmit;
window.deleteLifeEvent = deleteLifeEvent;

function triggerConfetti() {
    if (typeof confetti === 'function') {
        confetti({
            particleCount: 90,
            spread: 80,
            origin: { y: 0.6 }
        });
    }
}

function showToast(title, msg) {
    const toast = document.getElementById('toast');
    if (!toast) return;

    document.getElementById('toast-title').innerText = title;
    document.getElementById('toast-msg').innerText = msg;

    toast.classList.add('is-on');

    // UX: restart the hide timer so back-to-back toasts each get full reading time
    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toast.classList.remove('is-on');
    }, 3500);
}

// Visual life grid helpers & controller functions
function getWeekDateRange(birthDateVal, weekIndex) {
    const [birthYear, birthMonth] = birthDateVal.split('-').map(Number);
    const birthDate = new Date(birthYear, birthMonth - 1, 1);
    
    const startDate = new Date(birthDate);
    startDate.setDate(startDate.getDate() + (weekIndex * 7));
    
    const endDate = new Date(startDate);
    endDate.setDate(endDate.getDate() + 6);
    
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return `${startDate.toLocaleDateString('en-US', options)} to ${endDate.toLocaleDateString('en-US', options)}`;
}

function openLifeEventModal(weekIndex, birthDateVal) {
    document.getElementById('life-event-week-index').value = weekIndex;
    const dateRange = getWeekDateRange(birthDateVal, weekIndex);
    const age = Math.floor(weekIndex / 52);
    document.getElementById('life-event-date-label').innerText = `${dateRange} (Umar: ${age} Saal)`;
    
    const lifeEvent = lifeGridEvents[weekIndex];
    const deleteBtn = document.getElementById('life-event-delete-btn');
    
    if (lifeEvent) {
        document.getElementById('life-event-title').value = lifeEvent.title;
        document.getElementById('life-event-category').value = lifeEvent.category;
        document.getElementById('life-event-emoji').value = lifeEvent.emoji || 'star';
        document.getElementById('life-event-note').value = lifeEvent.note || '';
        if (deleteBtn) deleteBtn.classList.remove('hidden');
    } else {
        document.getElementById('life-event-title').value = '';
        document.getElementById('life-event-category').value = 'relationships';
        document.getElementById('life-event-emoji').value = 'star';
        document.getElementById('life-event-note').value = '';
        if (deleteBtn) deleteBtn.classList.add('hidden');
    }
    
    const modal = document.getElementById('modal-life-event');
    if (modal) modal.classList.remove('hidden');

    // UX: move focus into the modal for keyboard users
    setTimeout(() => {
        const titleInput = document.getElementById('life-event-title');
        if (titleInput) titleInput.focus();
    }, 50);
}

function closeLifeEventModal() {
    const modal = document.getElementById('modal-life-event');
    if (modal) modal.classList.add('hidden');
}

function handleLifeEventSubmit(e) {
    e.preventDefault();
    const weekIndex = document.getElementById('life-event-week-index').value;
    const title = document.getElementById('life-event-title').value.trim();
    const category = document.getElementById('life-event-category').value;
    const emoji = document.getElementById('life-event-emoji').value;
    const note = document.getElementById('life-event-note').value.trim();
    
    if (!title) return;
    
    lifeGridEvents[weekIndex] = { title, category, emoji, note };
    saveJSON(STORAGE_KEYS.lifeEvents, lifeGridEvents);
    
    closeLifeEventModal();
    updateLifeGrid();
    celebrate('Event Logged!', 'Memory has been added to your visual life timeline.');
}

function deleteLifeEvent() {
    const weekIndex = document.getElementById('life-event-week-index').value;
    if (lifeGridEvents[weekIndex]) {
        delete lifeGridEvents[weekIndex];
        saveJSON(STORAGE_KEYS.lifeEvents, lifeGridEvents);
    }
    closeLifeEventModal();
    updateLifeGrid();
    showToast('Event Deleted', 'Memory removed from your visual life timeline.');
}

// ---------------------------------------------------------------------------
// SOMEDAY Sheet DB — offline-first sync via Apps Script proxy (static-safe).
// localStorage stays the source of truth; Sheet is a backup + cross-device copy.
// Service-account JSON is NEVER used here (it would leak the private key).
// Setup: see SHEET_DB_SETUP.md. Config lives in localStorage (per browser).
// ---------------------------------------------------------------------------
const SHEET_LS = {
    url: 'someday_sheet_url',
    token: 'someday_sheet_token',
    enabled: 'someday_sheet_enabled',
    deviceId: 'someday_device_id',
    lastSync: 'someday_sheet_last_sync'
};
let sheetPushTimer = null;
let sheetSyncing = false;
let sheetApplyingRemote = false;

function getDeviceId() {
    let id = null;
    try { id = localStorage.getItem(SHEET_LS.deviceId); } catch (e) {}
    if (!id) {
        id = 'dev-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8);
        try { localStorage.setItem(SHEET_LS.deviceId, id); } catch (e) {}
    }
    return id;
}

function getSheetConfig() {
    let url = '', token = '', enabled = false;
    try {
        url = (localStorage.getItem(SHEET_LS.url) || '').trim();
        token = (localStorage.getItem(SHEET_LS.token) || '').trim();
        enabled = localStorage.getItem(SHEET_LS.enabled) === '1';
    } catch (e) {}
    return { url, token, enabled, deviceId: getDeviceId() };
}

function setSyncStatus(text, mode) {
    const el = document.getElementById('sheet-status');
    if (!el) return;
    el.innerText = text;
    el.dataset.state = mode || 'idle';
    const dot = document.getElementById('sheet-status-dot');
    if (dot) dot.classList.toggle('is-live', mode === 'ok');
}

function sheetNow() { return new Date().toISOString(); }

function asRow(item, fallbackId) {
    const id = String((item && item.id) || fallbackId || '');
    if (!id) return null;
    return { id, updated_at: (item && item.updated_at) || sheetNow(), payload: item || {} };
}

// Full local snapshot -> rows per Sheet tab
function collectSheetSnapshot() {
    const now = sheetNow();
    const mapRows = (arr) => (arr || []).map((it, i) => asRow(Object.assign({ updated_at: now }, it), 'row-' + i)).filter(Boolean);
    const lifeRows = Object.keys(lifeGridEvents || {}).map((wk) => ({
        id: String(wk),
        updated_at: ((lifeGridEvents[wk] && lifeGridEvents[wk].updated_at) || now),
        payload: lifeGridEvents[wk]
    }));
    let profile = { updated_at: now };
    try {
        profile = {
            birthdate: localStorage.getItem(STORAGE_KEYS.birthdate) || '',
            lifespan: localStorage.getItem(STORAGE_KEYS.lifespan) || '',
            parentAge: localStorage.getItem(STORAGE_KEYS.parentAge) || '',
            visitsYear: localStorage.getItem(STORAGE_KEYS.visits_year || STORAGE_KEYS.visitsYear) || '',
            lang: 'en',
            updated_at: now
        };
    } catch (e) {}
    return {
        profiles: [{ id: 'default', updated_at: now, payload: profile }],
        blueprints: mapRows(activeBlueprints),
        contracts: mapRows(savedContracts),
        weekly_targets: mapRows(weeklyTargets),
        achievements: mapRows(pastAchievements),
        life_events: lifeRows
    };
}

// Last-write-wins merge of one tab's rows into local array items
function mergeRows(localArr, rows) {
    const byId = {};
    (localArr || []).forEach((it) => { if (it && it.id) byId[String(it.id)] = it; });
    let changed = false;
    (rows || []).forEach((r) => {
        if (!r || !r.id) return;
        const cur = byId[String(r.id)];
        const remoteTs = String((r && r.updated_at) || '');
        const localTs = String((cur && cur.updated_at) || '');
        if (!cur || remoteTs > localTs) {
            byId[String(r.id)] = Object.assign({}, r.payload, { id: String(r.id), updated_at: remoteTs });
            changed = true;
        }
    });
    return { merged: Object.values(byId), changed };
}

function applySheetSnapshot(data) {
    if (!data) return false;
    sheetApplyingRemote = true;
    try {
        if (data.blueprints) {
            const m = mergeRows(activeBlueprints, data.blueprints);
            if (m.changed) { activeBlueprints = m.merged; saveJSON(STORAGE_KEYS.blueprints, activeBlueprints); }
        }
        if (data.contracts) {
            const m = mergeRows(savedContracts, data.contracts);
            if (m.changed) { savedContracts = m.merged; saveJSON(STORAGE_KEYS.contracts, savedContracts); }
        }
        if (data.weekly_targets) {
            const m = mergeRows(weeklyTargets, data.weekly_targets);
            if (m.changed) { weeklyTargets = m.merged; saveJSON(STORAGE_KEYS.weeklyTargets, weeklyTargets); }
        }
        if (data.achievements) {
            const m = mergeRows(pastAchievements, data.achievements);
            if (m.changed) { pastAchievements = m.merged; saveJSON(STORAGE_KEYS.pastAchievements, pastAchievements); }
        }
        if (data.life_events) {
            let changed = false;
            (data.life_events || []).forEach((r) => {
                if (!r || r.id === undefined) return;
                const cur = lifeGridEvents[String(r.id)];
                const remoteTs = String(r.updated_at || '');
                const localTs = String((cur && cur.updated_at) || '');
                if (!cur || remoteTs > localTs) {
                    lifeGridEvents[String(r.id)] = Object.assign({}, r.payload, { updated_at: remoteTs });
                    changed = true;
                }
            });
            if (changed) saveJSON(STORAGE_KEYS.lifeEvents, lifeGridEvents);
        }
        if (data.profiles && data.profiles.length) {
            const p = (data.profiles.find((r) => r.id === 'default') || data.profiles[0]).payload || {};
            try {
                if (p.birthdate) localStorage.setItem(STORAGE_KEYS.birthdate, p.birthdate);
                if (p.lifespan) localStorage.setItem(STORAGE_KEYS.lifespan, p.lifespan);
                if (p.parentAge) localStorage.setItem(STORAGE_KEYS.parentAge, p.parentAge);
                if (p.visitsYear) localStorage.setItem(STORAGE_KEYS.visits_year || STORAGE_KEYS.visitsYear, p.visitsYear);
            } catch (e) {}
        }
    } finally {
        sheetApplyingRemote = false;
    }
    // Re-render everything (cheap enough, single pass each)
    try {
        updateLifeGrid();
        renderBlueprints();
        renderWeeklyTargets();
        renderPastAchievements();
        renderContractsList();
        updateSprintSelect();
        refreshIcons();
    } catch (e) {}
    return true;
}

function scheduleSheetPush() {
    if (sheetApplyingRemote || sheetSyncing) return;
    let cfg = null;
    try { cfg = getSheetConfig(); } catch (e) { return; }
    if (!cfg.enabled || !cfg.url || !cfg.token) return;
    if (sheetPushTimer) clearTimeout(sheetPushTimer);
    sheetPushTimer = setTimeout(() => { pushSheetNow(true); }, 2000);
    setSyncStatus('Sync pending…', 'warn');
}

function pushSheetNow(silent) {
    const cfg = getSheetConfig();
    if (!cfg.enabled || !cfg.url || !cfg.token) {
        if (!silent) showToast('Cloud Sync off', 'Set Apps Script URL + token and enable sync.');
        return Promise.resolve(false);
    }
    if (sheetSyncing) return Promise.resolve(false);
    sheetSyncing = true;
    if (!silent) setSyncStatus('Syncing…', 'warn');
    const body = { token: cfg.token, user_id: cfg.deviceId, type: 'all', data: collectSheetSnapshot() };
    return fetch(cfg.url, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body) })
        .then((r) => r.json())
        .then((j) => {
            sheetSyncing = false;
            if (j && j.ok) {
                try { localStorage.setItem(SHEET_LS.lastSync, sheetNow()); } catch (e) {}
                setSyncStatus('Synced ✓ ' + new Date().toLocaleTimeString(), 'ok');
                return true;
            }
            setSyncStatus('Sync failed: ' + ((j && j.error) || 'unknown'), 'err');
            if (!silent) showToast('Sync failed', String((j && j.error) || 'unknown'));
            return false;
        })
        .catch((err) => {
            sheetSyncing = false;
            setSyncStatus('Sync offline, local saved', 'warn');
            return false;
        });
}

function pullSheetNow() {
    const cfg = getSheetConfig();
    if (!cfg.url || !cfg.token) {
        showToast('Cloud Sync off', 'Set Apps Script URL + token first.');
        return Promise.resolve(false);
    }
    setSyncStatus('Pulling…', 'warn');
    const u = cfg.url + '?action=pull&user_id=' + encodeURIComponent(cfg.deviceId) + '&token=' + encodeURIComponent(cfg.token);
    return fetch(u)
        .then((r) => r.json())
        .then((j) => {
            if (j && j.ok) {
                applySheetSnapshot(j.data);
                try { localStorage.setItem(SHEET_LS.lastSync, sheetNow()); } catch (e) {}
                setSyncStatus('Pulled ✓ ' + new Date().toLocaleTimeString(), 'ok');
                showToast('Cloud pull done', 'Sheet data merged.');
                return true;
            }
            setSyncStatus('Pull failed: ' + ((j && j.error) || 'unknown'), 'err');
            showToast('Pull failed', String((j && j.error) || 'unknown'));
            return false;
        })
        .catch(() => {
            setSyncStatus('Offline, local data active', 'warn');
            return false;
        });
}

function syncSheetNow() {
    pullSheetNow().then((ok) => { if (ok) pushSheetNow(true); else pushSheetNow(false); });
}

function saveSheetConfigFromUI() {
    const urlEl = document.getElementById('sheet-url');
    const tokEl = document.getElementById('sheet-token');
    const enEl = document.getElementById('sheet-enabled');
    try {
        localStorage.setItem(SHEET_LS.url, (urlEl && urlEl.value || '').trim());
        localStorage.setItem(SHEET_LS.token, (tokEl && tokEl.value || '').trim());
        localStorage.setItem(SHEET_LS.enabled, (enEl && enEl.checked) ? '1' : '0');
    } catch (e) {}
    const cfg = getSheetConfig();
    setSyncStatus(cfg.enabled ? 'Enabled, pull on load' : 'Disabled, local only', cfg.enabled ? 'ok' : '');
    showToast('Cloud settings saved', cfg.enabled ? 'Device ID: ' + cfg.deviceId : 'Sync disabled, local only.');
    if (cfg.enabled && cfg.url && cfg.token) pullSheetNow();
}

function initSheetSyncUI() {
    const cfg = getSheetConfig();
    const urlEl = document.getElementById('sheet-url');
    const tokEl = document.getElementById('sheet-token');
    const enEl = document.getElementById('sheet-enabled');
    const devEl = document.getElementById('sheet-device');
    if (urlEl) urlEl.value = cfg.url;
    if (enEl) enEl.checked = cfg.enabled;
    // NOTE: token input left blank on purpose if already saved? No — fill it, it's the user's own browser.
    if (tokEl && !tokEl.value) tokEl.value = cfg.token;
    if (devEl) devEl.innerText = cfg.deviceId;
    if (cfg.enabled && cfg.url && cfg.token) {
        setSyncStatus('Auto-pull on start…', 'warn');
        pullSheetNow();
    } else {
        setSyncStatus(cfg.url || cfg.token ? 'Disabled, local only' : 'Local only, setup in SHEET_DB_SETUP.md', '');
    }
}

window.getDeviceId = getDeviceId;
window.getSheetConfig = getSheetConfig;
window.scheduleSheetPush = scheduleSheetPush;
window.pushSheetNow = pushSheetNow;
window.pullSheetNow = pullSheetNow;
window.syncSheetNow = syncSheetNow;
window.saveSheetConfigFromUI = saveSheetConfigFromUI;
window.initSheetSyncUI = initSheetSyncUI;
