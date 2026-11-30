const CALENDAR_YEAR = 2026;
const CALENDAR_MONTH = 11; // December, zero-indexed

const PREVIEW_MODE = false;

const STORAGE_KEY = PREVIEW_MODE
    ? 'merry-moth-preview'
    : `merry-moth-${CALENDAR_YEAR}`;

const calendarGrid = document.querySelector('#calendar-grid');
const letterDialog = document.querySelector('#letter-dialog');
const letterDate = document.querySelector('#letter-date');
const letterTitle = document.querySelector('#letter-title');
const letterContent = document.querySelector('#letter-content');
const closeLetterButton = document.querySelector('#close-letter');
const completeButton = document.querySelector('#complete-activity');

let activeDay = null;
let activeEnvelope = null;


function createEnvelope(day, state = 'locked', isToday = false) {
    const envelope = document.createElement('button');
    const isOpened = state === 'opened' || state === 'completed';

    const stateLabels = {
        locked: 'Not yet available',
        available: 'Ready to open',
        opened: 'Letter opened',
        completed: 'Activity completed'
    };

    envelope.type = 'button';
    envelope.classList.add('envelope', `is-${state}`);
    envelope.dataset.day = day;
    envelope.disabled = state === 'locked';

    if (isOpened) {
        envelope.classList.add('is-opened');
    }

    if (isToday) {
        envelope.classList.add('is-today');
    }

    envelope.setAttribute(
        'aria-label',
        `December ${day}: ${stateLabels[state]}`
    );

    const flap = `
        <path
            class="envelope__flap"
            d="M10 65 H180 L95 125 Z"
            stroke-linejoin="round"
        />
    `;

    envelope.innerHTML = `
        <svg
            class="envelope__art"
            viewBox="0 0 190 165"
            aria-hidden="true"
        >
            <!-- Back of the envelope -->
            <rect
                class="envelope__back"
                x="10"
                y="65"
                width="170"
                height="92"
                rx="3"
            />

            <!-- Open flap sits behind the letter -->
            ${isOpened ? flap : ''}

            <!-- Letter -->
            <g class="envelope__letter">
                <rect
                    class="envelope__letter-paper"
                    x="26"
                    y="29"
                    width="138"
                    height="110"
                    rx="2"
                />

                <text
                    class="envelope__number envelope__number--open"
                    x="95"
                    y="48"
                >${day}</text>

                <path
                    class="envelope__letter-line"
                    d="M45 65 H145 M45 72 H145 M57 79 H133"
                    fill="none"
                />
            </g>

            <!-- Side folds -->
            <path
                class="envelope__sides"
                d="M10 65 L95 118 L180 65 V157 H10 Z"
                stroke-linejoin="round"
            />

            <!-- Bottom pocket -->
            <path
                class="envelope__pocket"
                d="M10 157 L95 92 L180 157 Z"
                stroke-linejoin="round"
            />

            <!-- Closed flap sits above the pocket -->
            ${!isOpened ? flap : ''}

            <text
                class="envelope__number envelope__number--closed"
                x="95"
                y="87"
            >${day}</text>
        </svg>

        <span
            class="envelope__seal"
            aria-hidden="true"
        ></span>

        <span
            class="envelope__status"
            aria-hidden="true"
        >${
            state === 'completed' ? '✓' :
            state === 'opened' ? '❦' :
            state === 'locked' ? '🔒' : ''
        }</span>
    `;

    return envelope;
}


function renderCalendar() {
    calendarGrid.replaceChildren();

    for (let day = 1; day <= 31; day++) {
        const envelope = createEnvelope(
            day,
            getEnvelopeState(day),
            isToday(day)
        );

        calendarGrid.append(envelope);
    }
}

function updateEnvelope(day) {
    const currentEnvelope = calendarGrid.querySelector(
        `[data-day="${day}"]`
    );

    const newEnvelope = createEnvelope(
        day,
        getEnvelopeState(day),
        isToday(day)
    );

    currentEnvelope?.replaceWith(newEnvelope);

    return newEnvelope;
}

function loadProgress() {
    try {
        const saved = JSON.parse(
            localStorage.getItem(STORAGE_KEY)
        );

        return {
            opened: Array.isArray(saved?.opened)
                ? saved.opened
                : [],

            completed: Array.isArray(saved?.completed)
                ? saved.completed
                : []
        };
    } catch {
        return {
            opened: [],
            completed: []
        };
    }
}

let progress = loadProgress();

function saveProgress() {
    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(progress)
        );
    } catch (error) {
        console.warn('Unable to save calendar progress.', error);
    }
}

function markAsOpened(day) {
    if (!progress.opened.includes(day)) {
        progress.opened.push(day);
        saveProgress();
    }
}

function toggleCompleted(day) {
    if (progress.completed.includes(day)) {
        progress.completed = progress.completed.filter(
            completedDay => completedDay !== day
        );
    } else {
        progress.completed.push(day);
        markAsOpened(day);
    }

    saveProgress();
}


function getCurrentDate() {
    if (PREVIEW_MODE) {
        return new Date(CALENDAR_YEAR, CALENDAR_MONTH, 4);
    }

    return new Date();
}

function getUnlockDate(day) {
    return new Date(
        CALENDAR_YEAR,
        CALENDAR_MONTH,
        day
    );
}

function isUnlocked(day) {
    return PREVIEW_MODE ||
        getCurrentDate() >= getUnlockDate(day);
}

function isToday(day) {
    const today = getCurrentDate();

    return (
        today.getFullYear() === CALENDAR_YEAR &&
        today.getMonth() === CALENDAR_MONTH &&
        today.getDate() === day
    );
}

function getEnvelopeState(day) {
    if (!isUnlocked(day)) {
        return 'locked';
    }

    if (progress.completed.includes(day)) {
        return 'completed';
    }

    if (progress.opened.includes(day)) {
        return 'opened';
    }

    return 'available';
}


function updateCompletionButton() {
    const isCompleted = progress.completed.includes(activeDay);

    completeButton.textContent = isCompleted
        ? '✓ Completed · Undo'
        : 'Mark as completed';

    completeButton.classList.toggle(
        'is-completed',
        isCompleted
    );

    completeButton.setAttribute(
        'aria-pressed',
        String(isCompleted)
    );
}

function openLetter(day) {
    if (!isUnlocked(day) || letterDialog.open) {
        return;
    }

    activeDay = day;

    const activity = activities[day] || {
        title: 'A Letter in the Making',
        content: `
            <p>Dear guest,</p>

            <p>Your Innkeeper is still putting the finishing
            touches on this particular letter.</p>

            <p>Do forgive the ink stains.</p>

            <div class="signature">
                Yours apologetically,<br>
                Your Innkeeper
            </div>
        `
    };

    letterDate.textContent = `December ${day}, ${CALENDAR_YEAR}`;
    letterTitle.textContent = activity.title;
    letterContent.innerHTML = activity.content;

    markAsOpened(day);
    activeEnvelope = updateEnvelope(day);

    updateCompletionButton();

    letterDialog.showModal();
}

calendarGrid.addEventListener('click', event => {
    const envelope = event.target.closest('.envelope');

    if (!envelope || envelope.disabled) {
        return;
    }

    openLetter(Number(envelope.dataset.day));
});


completeButton.addEventListener('click', () => {
    if (activeDay === null) {
        return;
    }

    toggleCompleted(activeDay);
    updateCompletionButton();

    activeEnvelope = updateEnvelope(activeDay);
});

closeLetterButton.addEventListener('click', () => {
    letterDialog.close();
});

letterDialog.addEventListener('click', event => {
    if (event.target === letterDialog) {
        letterDialog.close();
    }
});

letterDialog.addEventListener('close', () => {
    activeEnvelope?.focus();

    activeDay = null;
    activeEnvelope = null;
});


function refreshCalendarDates() {
    const focusedDay = document.activeElement
        ?.closest('.envelope')
        ?.dataset.day;

    for (let day = 1; day <= 31; day++) {
        const envelope = calendarGrid.querySelector(
            `[data-day="${day}"]`
        );

        if (!envelope) continue;

        const expectedState = getEnvelopeState(day);
        const expectedToday = isToday(day);

        const stateChanged = !envelope.classList.contains(
            `is-${expectedState}`
        );

        const todayChanged =
            envelope.classList.contains('is-today') !== expectedToday;

        if (stateChanged || todayChanged) {
            const updated = updateEnvelope(day);

            if (activeDay === day) {
                activeEnvelope = updated;
            }

            if (focusedDay === String(day)) {
                updated.focus();
            }
        }
    }
}

function scheduleMidnightRefresh() {
    const now = new Date();

    const nextMidnight = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate() + 1
    );

    const delay = nextMidnight - now;

    setTimeout(() => {
        refreshCalendarDates();
        scheduleMidnightRefresh();
    }, delay + 100);
}

renderCalendar();

if (!PREVIEW_MODE) {
    scheduleMidnightRefresh();

    document.addEventListener('visibilitychange', () => {
        if (!document.hidden) {
            refreshCalendarDates();
        }
    });

    window.addEventListener('focus', refreshCalendarDates);
}
