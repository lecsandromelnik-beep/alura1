// Timezone data
const timezones = [
    { name: 'New York', timezone: 'America/New_York', emoji: '🗽' },
    { name: 'Los Angeles', timezone: 'America/Los_Angeles', emoji: '🌴' },
    { name: 'Chicago', timezone: 'America/Chicago', emoji: '🏙️' },
    { name: 'Denver', timezone: 'America/Denver', emoji: '⛰️' },
    { name: 'London', timezone: 'Europe/London', emoji: '🇬🇧' },
    { name: 'Paris', timezone: 'Europe/Paris', emoji: '🗼' },
    { name: 'Berlin', timezone: 'Europe/Berlin', emoji: '🇩🇪' },
    { name: 'Moscow', timezone: 'Europe/Moscow', emoji: '🇷🇺' },
    { name: 'Dubai', timezone: 'Asia/Dubai', emoji: '🏜️' },
    { name: 'India', timezone: 'Asia/Kolkata', emoji: '🇮🇳' },
    { name: 'Bangkok', timezone: 'Asia/Bangkok', emoji: '🇹🇭' },
    { name: 'Shanghai', timezone: 'Asia/Shanghai', emoji: '🏯' },
    { name: 'Hong Kong', timezone: 'Asia/Hong_Kong', emoji: '🇭🇰' },
    { name: 'Tokyo', timezone: 'Asia/Tokyo', emoji: '🗾' },
    { name: 'Seoul', timezone: 'Asia/Seoul', emoji: '🇰🇷' },
    { name: 'Sydney', timezone: 'Australia/Sydney', emoji: '🦘' },
    { name: 'Auckland', timezone: 'Pacific/Auckland', emoji: '🇳🇿' },
];

// DOM Elements
const clocksGrid = document.getElementById('clocksGrid');
const toggleButton = document.getElementById('toggleButton');
const addClockBtn = document.getElementById('addClockBtn');
const timezoneSelect = document.getElementById('timezoneSelect');

// State
let clocks = [];
let darkMode = localStorage.getItem('darkMode') === 'true';

// Initialize
function init() {
    // Apply saved dark mode
    if (darkMode) {
        document.body.classList.add('dark-mode');
        updateToggleButton();
    }

    // Load saved clocks from localStorage
    const savedClocks = localStorage.getItem('clocks');
    if (savedClocks) {
        clocks = JSON.parse(savedClocks);
        renderClocks();
    } else {
        // Add default clocks
        addClock('America/New_York');
        addClock('Europe/London');
        addClock('Asia/Tokyo');
    }

    // Start clock updates
    updateAllClocks();
    setInterval(updateAllClocks, 1000);
}

// Toggle dark mode
toggleButton.addEventListener('click', () => {
    darkMode = !darkMode;
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', darkMode);
    updateToggleButton();
});

function updateToggleButton() {
    toggleButton.textContent = darkMode ? '☀️ Light Mode' : '🌙 Dark Mode';
}

// Add new clock
addClockBtn.addEventListener('click', () => {
    if (timezoneSelect.value) {
        addClock(timezoneSelect.value);
        timezoneSelect.value = '';
    } else {
        alert('Please select a timezone first');
    }
});

function addClock(timezone) {
    // Check if timezone already exists
    if (clocks.find(c => c.timezone === timezone)) {
        alert('This timezone is already added!');
        return;
    }

    const timezoneData = timezones.find(t => t.timezone === timezone);
    if (!timezoneData) return;

    clocks.push({
        id: Date.now(),
        ...timezoneData
    });

    saveClocks();
    renderClocks();
}

// Remove clock
function removeClock(id) {
    clocks = clocks.filter(c => c.id !== id);
    saveClocks();
    renderClocks();
}

// Save clocks to localStorage
function saveClocks() {
    localStorage.setItem('clocks', JSON.stringify(clocks));
}

// Render clocks
function renderClocks() {
    if (clocks.length === 0) {
        clocksGrid.innerHTML = `
            <div class="empty-state" style="grid-column: 1 / -1;">
                <h2>⏰ No Timezones Added</h2>
                <p>Select a timezone above to add a clock</p>
                <button class="add-clock-btn" onclick="document.getElementById('timezoneSelect').focus()">Select Timezone</button>
            </div>
        `;
        return;
    }

    clocksGrid.innerHTML = clocks.map(clock => `
        <div class="clock-card">
            <div class="timezone-name">${clock.emoji} ${clock.name}</div>
            <div class="timezone-offset" id="offset-${clock.id}"></div>
            <div class="time-display" id="time-${clock.id}">--:--:--</div>
            <div class="date-display" id="date-${clock.id}"></div>
            <div class="day-display" id="day-${clock.id}"></div>
            <button class="remove-btn" onclick="removeClock(${clock.id})">Remove</button>
        </div>
    `).join('');
}

// Update all clocks
function updateAllClocks() {
    clocks.forEach(clock => {
        updateClock(clock);
    });
}

// Update individual clock
function updateClock(clock) {
    const now = new Date();
    const formatter = new Intl.DateTimeFormat('en-US', {
        timeZone: clock.timezone,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
    });

    const dateFormatter = new Intl.DateTimeFormat('en-US', {
        timeZone: clock.timezone,
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });

    const dayFormatter = new Intl.DateTimeFormat('en-US', {
        timeZone: clock.timezone,
        weekday: 'long'
    });

    // Get offset
    const offsetFormatter = new Intl.DateTimeFormat('en-US', {
        timeZone: clock.timezone,
        timeZoneName: 'shortOffset'
    });

    const timeString = formatter.format(now);
    const dateString = dateFormatter.format(now);
    const dayString = dayFormatter.format(now);
    const offsetString = offsetFormatter.format(now).split(' ')[1];

    document.getElementById(`time-${clock.id}`).textContent = timeString;
    document.getElementById(`date-${clock.id}`).textContent = dateString;
    document.getElementById(`day-${clock.id}`).textContent = dayString;
    document.getElementById(`offset-${clock.id}`).textContent = offsetString;
}

// Initialize app
init();

console.log('✅ Digital Clock App Loaded Successfully!');
