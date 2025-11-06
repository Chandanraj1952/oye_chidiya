// Get the card element
const card = document.getElementById('card');
const heartsContainer = document.getElementById('hearts-container');

// Add a click event listener to the card
card.addEventListener('click', function() {
    // Toggle the 'is-flipped' class
    card.classList.toggle('is-flipped');
    
    // Check if the card is now flipped (showing the inside)
    if (card.classList.contains('is-flipped')) {
        // If it is, start the heart stream
        startHeartStream();
    }
});

function startHeartStream() {
    // Create a new heart at a regular interval
    const heartInterval = setInterval(() => {
        // Only create hearts if the card is *still* open
        if (card.classList.contains('is-flipped')) {
            createHeart();
        } else {
            // If the card is closed, stop the interval
            clearInterval(heartInterval);
        }
    }, 300); // A new heart every 300 milliseconds
}

function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('flying-heart');
    heart.innerHTML = '&#10084;'; // Heart HTML entity
    
    // Start from a random horizontal position at the bottom
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.top = '100vh'; 

    // Randomize the animation duration (3s to 5s)
    heart.style.animationDuration = (Math.random() * 2 + 3) + 's';
    
    // Randomize the size (1rem to 2rem)
    heart.style.fontSize = (Math.random() * 1 + 1) + 'rem';
    
    // Randomize the opacity (0.5 to 1.0)
    heart.style.opacity = Math.random() * 0.5 + 0.5;

    // Add the heart to the container
    heartsContainer.appendChild(heart);

    // Remove the heart from the DOM after its animation finishes
    setTimeout(() => {
        heart.remove();
    }, 5000); // Match max animation duration
}