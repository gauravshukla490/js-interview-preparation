// ==================== DEBOUNCING ====================

// Definition:
// Debouncing ensures that a function runs only AFTER the event
// has stopped happening for a specified amount of time.

// Example use cases:
// - Search input / autocomplete
// - API calls while typing
// - Form validation

// Implementation:

function debounce(fn, delay) {
    let timer;

    return function (...args) {
        clearTimeout(timer);

        timer = setTimeout(() => {
            fn.apply(this, args);
        }, delay);
    };
}

// Usage:
// const handleSearch = debounce(() => {
//     console.log("API Call");
// }, 500);


// ==================== THROTTLING ====================

// Definition:
// Throttling ensures that a function runs AT MOST ONCE
// within a specified time interval.

// Example use cases:
// - Scroll events
// - Mouse movement
// - Window resize
// - Continuous events

// Implementation:

function throttle(fn, delay) {
    let lastCall = 0;

    return function (...args) {
        const now = Date.now();

        if (now - lastCall >= delay) {
            lastCall = now;
            fn.apply(this, args);
        }
    };
}

// Usage:
// const handleScroll = throttle(() => {
//     console.log("Scroll event");
// }, 500);


// ==================== MAIN DIFFERENCE ====================

// Debounce:
// "Wait until events STOP, then execute."

// Throttle:
// "Events keep happening, but execute at fixed intervals."

// Debounce → Search box
// Throttle → Scroll