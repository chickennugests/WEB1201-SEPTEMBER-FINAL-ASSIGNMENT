/**
 * Selects a random restaurant from the globally available 'restraunts' array.
 */
function openRandomRestaurant() {
    // 1. Check if restraunts array exists (from restraunt.js)
    if (typeof restraunts === 'undefined' || !Array.isArray(restraunts)) {
        console.error("Error: restraunts data not found.");
        return;
    }
    
    // 2. Filter out empty templates
    const availableRestaurants = restraunts.filter(r => r.name && r.slug);
    
    if (availableRestaurants.length === 0) {
        alert("No restaurants available!");
        return;
    }

    // 3. Pick random
    const randomIndex = Math.floor(Math.random() * availableRestaurants.length);
    const selected = availableRestaurants[randomIndex];

    // 4. Redirect immediately
    console.log("Opening chest: " + selected.name);
    window.location.href = `restraunt_detail.html?slug=${selected.slug}`;
}

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    const chestButton = document.getElementById('open-chest-btn');
    if (chestButton) {
        chestButton.addEventListener('click', openRandomRestaurant);
    }
});