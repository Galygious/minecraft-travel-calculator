// Constants
const GLIDE_RATIO = 9; // 100 blocks up = 900 blocks forward (9:1 ratio)
const GLIDE_SPEED = 1250; // blocks per minute
const ELYTRA_DURABILITY_UNBREAKING = 1728; // durability points
const ELYTRA_DURABILITY_REGULAR = 432; // durability points
const FLIGHT_TIME_UNBREAKING = 28.8; // minutes
const FLIGHT_TIME_REGULAR = 7.2; // minutes
const DISTANCE_UNBREAKING = 35000; // blocks
const DISTANCE_REGULAR = 8700; // blocks
const ROCKET_HEIGHT = 50; // blocks per rocket
const ROCKETS_PER_1000_HEIGHT = 20; // rockets needed per 1000 blocks of height

// State
let currentFlightData = null;
let timerInterval = null;
let timerStartTime = null;
let elapsedTime = 0; // in seconds
let elytrasUsed = 0;
let currentElytraType = 'unbreaking';
let nextSwapTime = null;

// DOM Elements
const calculateBtn = document.getElementById('calculateBtn');
const resultsSection = document.getElementById('resultsSection');
const timerSection = document.getElementById('timerSection');

// Input fields
const startX = document.getElementById('startX');
const startZ = document.getElementById('startZ');
const startY = document.getElementById('startY');
const endX = document.getElementById('endX');
const endZ = document.getElementById('endZ');
const endY = document.getElementById('endY');

// Result displays
const totalDistanceEl = document.getElementById('totalDistance');
const requiredHeightEl = document.getElementById('requiredHeight');
const flightTimeEl = document.getElementById('flightTime');
const durabilityUnbreakingEl = document.getElementById('durabilityUnbreaking');
const durabilityRegularEl = document.getElementById('durabilityRegular');
const elytrasUnbreakingEl = document.getElementById('elytrasUnbreaking');
const elytrasRegularEl = document.getElementById('elytrasRegular');
const rocketsNeededEl = document.getElementById('rocketsNeeded');

// Timer elements
const timerDisplay = document.getElementById('timerDisplay');
const timerStatus = document.getElementById('timerStatus');
const startTimerBtn = document.getElementById('startTimerBtn');
const swapElytraBtn = document.getElementById('swapElytraBtn');
const resetTimerBtn = document.getElementById('resetTimerBtn');
const currentDurabilityEl = document.getElementById('currentDurability');
const elytrasUsedEl = document.getElementById('elytrasUsed');
const nextSwapAlertEl = document.getElementById('nextSwapAlert');
const alertsContainer = document.getElementById('alertsContainer');
const elytraTypeRadios = document.querySelectorAll('input[name="elytraType"]');

// Calculate 3D distance between two points
function calculateDistance(x1, y1, z1, x2, y2, z2) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const dz = z2 - z1;
    return Math.sqrt(dx * dx + dy * dy + dz * dz);
}

// Calculate horizontal distance (ignoring Y)
function calculateHorizontalDistance(x1, z1, x2, z2) {
    const dx = x2 - x1;
    const dz = z2 - z1;
    return Math.sqrt(dx * dx + dz * dz);
}

// Calculate required height for gliding
function calculateRequiredHeight(horizontalDistance) {
    // With ideal glide ratio: 100 blocks up = 900 blocks forward
    // So: height = distance / 9
    return Math.ceil(horizontalDistance / GLIDE_RATIO);
}

// Calculate flight time
function calculateFlightTime(horizontalDistance) {
    return horizontalDistance / GLIDE_SPEED;
}

// Calculate elytra durability percentage used
function calculateDurabilityPercentage(distance, isUnbreaking) {
    const maxDistance = isUnbreaking ? DISTANCE_UNBREAKING : DISTANCE_REGULAR;
    return Math.min(100, (distance / maxDistance) * 100);
}

// Calculate number of elytras needed
function calculateElytrasNeeded(distance, isUnbreaking) {
    const maxDistance = isUnbreaking ? DISTANCE_UNBREAKING : DISTANCE_REGULAR;
    return Math.ceil(distance / maxDistance);
}

// Calculate rockets needed
function calculateRocketsNeeded(height) {
    // 20 rockets per 1000 blocks of height
    return Math.ceil((height / 1000) * ROCKETS_PER_1000_HEIGHT);
}

// Format time as MM:SS
function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

// Format time as hours and minutes
function formatTimeLong(minutes) {
    if (minutes < 60) {
        return `${minutes.toFixed(1)} minutes`;
    }
    const hours = Math.floor(minutes / 60);
    const mins = Math.floor(minutes % 60);
    return `${hours}h ${mins}m`;
}

// Calculate travel
function calculateTravel() {
    const startXVal = parseFloat(startX.value);
    const startZVal = parseFloat(startZ.value);
    const startYVal = parseFloat(startY.value) || 64;
    const endXVal = parseFloat(endX.value);
    const endZVal = parseFloat(endZ.value);
    const endYVal = parseFloat(endY.value) || 64;

    // Validate inputs
    if (isNaN(startXVal) || isNaN(startZVal) || isNaN(endXVal) || isNaN(endZVal)) {
        alert('Please enter valid coordinates for X and Z values.');
        return;
    }

    // Calculate horizontal distance (for gliding, we use horizontal distance)
    const horizontalDistance = calculateHorizontalDistance(startXVal, startZVal, endXVal, endZVal);
    
    // Calculate total 3D distance
    const totalDistance = calculateDistance(startXVal, startYVal, startZVal, endXVal, endYVal, endZVal);
    
    // Calculate required height for gliding
    const requiredHeight = calculateRequiredHeight(horizontalDistance);
    
    // Calculate flight time
    const flightTime = calculateFlightTime(horizontalDistance);
    
    // Calculate durability percentages
    const durabilityUnbreaking = calculateDurabilityPercentage(horizontalDistance, true);
    const durabilityRegular = calculateDurabilityPercentage(horizontalDistance, false);
    
    // Calculate elytras needed
    const elytrasUnbreaking = calculateElytrasNeeded(horizontalDistance, true);
    const elytrasRegular = calculateElytrasNeeded(horizontalDistance, false);
    
    // Calculate rockets needed
    const rocketsNeeded = calculateRocketsNeeded(requiredHeight);
    
    // Store flight data
    currentFlightData = {
        horizontalDistance,
        totalDistance,
        requiredHeight,
        flightTime,
        durabilityUnbreaking,
        durabilityRegular,
        elytrasUnbreaking,
        elytrasRegular,
        rocketsNeeded
    };
    
    // Update display
    totalDistanceEl.textContent = Math.round(horizontalDistance).toLocaleString();
    requiredHeightEl.textContent = requiredHeight.toLocaleString();
    flightTimeEl.textContent = flightTime.toFixed(1);
    durabilityUnbreakingEl.textContent = durabilityUnbreaking.toFixed(1) + '%';
    durabilityRegularEl.textContent = durabilityRegular.toFixed(1) + '%';
    elytrasUnbreakingEl.textContent = elytrasUnbreaking;
    elytrasRegularEl.textContent = elytrasRegular;
    rocketsNeededEl.textContent = rocketsNeeded.toLocaleString();
    
    // Show results and timer sections
    resultsSection.style.display = 'block';
    timerSection.style.display = 'block';
    
    // Reset timer state
    resetTimer();
}

// Start timer
function startTimer() {
    if (!currentFlightData) {
        alert('Please calculate travel first!');
        return;
    }
    
    if (timerInterval) {
        return; // Already running
    }
    
    timerStartTime = Date.now() - (elapsedTime * 1000);
    timerInterval = setInterval(updateTimer, 1000);
    timerStatus.textContent = 'Flying...';
    startTimerBtn.disabled = true;
    
    // Set next swap time based on elytra type
    const maxFlightTime = currentElytraType === 'unbreaking' 
        ? FLIGHT_TIME_UNBREAKING 
        : FLIGHT_TIME_REGULAR;
    nextSwapTime = maxFlightTime * 60; // Convert to seconds
    
    updateNextSwapAlert();
}

// Update timer display
function updateTimer() {
    elapsedTime = Math.floor((Date.now() - timerStartTime) / 1000);
    timerDisplay.textContent = formatTime(elapsedTime);
    
    // Check for swap alerts
    checkSwapAlerts();
    
    // Update durability display
    updateDurabilityDisplay();
}

// Check for swap alerts
function checkSwapAlerts() {
    if (!nextSwapTime) return;
    
    const maxFlightTime = currentElytraType === 'unbreaking' 
        ? FLIGHT_TIME_UNBREAKING 
        : FLIGHT_TIME_REGULAR;
    const timeUntilSwap = (maxFlightTime * 60) - (elapsedTime % (maxFlightTime * 60));
    
    // Alert at 1 minute remaining
    if (timeUntilSwap <= 60 && timeUntilSwap > 59) {
        addAlert('warning', `⚠️ Swap elytra in 1 minute!`);
    }
    
    // Alert when time is up
    if (timeUntilSwap <= 0) {
        addAlert('danger', `🔴 SWAP ELYTRA NOW! Durability is critical!`);
    }
}

// Update durability display
function updateDurabilityDisplay() {
    if (!currentFlightData) return;
    
    const maxFlightTime = currentElytraType === 'unbreaking' 
        ? FLIGHT_TIME_UNBREAKING 
        : FLIGHT_TIME_REGULAR;
    const timeUsed = elapsedTime % (maxFlightTime * 60);
    const durabilityPercent = 100 - ((timeUsed / (maxFlightTime * 60)) * 100);
    
    currentDurabilityEl.textContent = Math.max(0, durabilityPercent).toFixed(1) + '%';
}

// Update next swap alert display
function updateNextSwapAlert() {
    if (!nextSwapTime) {
        nextSwapAlertEl.textContent = '-';
        return;
    }
    
    const maxFlightTime = currentElytraType === 'unbreaking' 
        ? FLIGHT_TIME_UNBREAKING 
        : FLIGHT_TIME_REGULAR;
    const timeUntilSwap = (maxFlightTime * 60) - (elapsedTime % (maxFlightTime * 60));
    
    if (timeUntilSwap > 0) {
        nextSwapAlertEl.textContent = formatTime(timeUntilSwap);
    } else {
        nextSwapAlertEl.textContent = 'NOW!';
    }
}

// Swap elytra
function swapElytra() {
    if (!timerInterval) {
        alert('Timer is not running!');
        return;
    }
    
    elytrasUsed++;
    elytrasUsedEl.textContent = elytrasUsed;
    
    // Reset the elapsed time for current elytra (keep total elapsed)
    const maxFlightTime = currentElytraType === 'unbreaking' 
        ? FLIGHT_TIME_UNBREAKING 
        : FLIGHT_TIME_REGULAR;
    
    // Adjust timer start time to account for the swap
    elapsedTime = Math.floor((Date.now() - timerStartTime) / 1000);
    const cyclesCompleted = Math.floor(elapsedTime / (maxFlightTime * 60));
    timerStartTime = Date.now() - ((elapsedTime % (maxFlightTime * 60)) * 1000);
    
    addAlert('info', `✅ Elytra swapped! New elytra equipped. (Total elytras used: ${elytrasUsed})`);
    updateDurabilityDisplay();
    updateNextSwapAlert();
}

// Reset timer
function resetTimer() {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
    
    elapsedTime = 0;
    elytrasUsed = 0;
    timerStartTime = null;
    nextSwapTime = null;
    
    timerDisplay.textContent = '00:00';
    timerStatus.textContent = 'Ready';
    currentDurabilityEl.textContent = '100%';
    elytrasUsedEl.textContent = '0';
    nextSwapAlertEl.textContent = '-';
    startTimerBtn.disabled = false;
    alertsContainer.innerHTML = '';
}

// Add alert
function addAlert(type, message) {
    const alert = document.createElement('div');
    alert.className = `alert alert-${type}`;
    alert.textContent = message;
    alertsContainer.insertBefore(alert, alertsContainer.firstChild);
    
    // Remove alert after 10 seconds
    setTimeout(() => {
        alert.remove();
    }, 10000);
}

// Event listeners
calculateBtn.addEventListener('click', calculateTravel);

startTimerBtn.addEventListener('click', startTimer);
swapElytraBtn.addEventListener('click', swapElytra);
resetTimerBtn.addEventListener('click', resetTimer);

// Update elytra type
elytraTypeRadios.forEach(radio => {
    radio.addEventListener('change', (e) => {
        currentElytraType = e.target.value;
        if (timerInterval) {
            updateDurabilityDisplay();
            updateNextSwapAlert();
        }
    });
});

// Allow Enter key to calculate
document.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && !timerInterval) {
        calculateTravel();
    }
});

