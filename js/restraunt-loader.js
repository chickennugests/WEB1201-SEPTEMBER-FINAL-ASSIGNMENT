// These const are for the buttons (Assumes these elements exist in the HTML)
const listElement = document.getElementById('restaurant-list');
const locationFilter = document.getElementById('location-filter');
const priceFilter = document.getElementById('price-filter');
const cuisineFilter = document.getElementById('cuisine-filter');
const applyButton = document.getElementById('apply-button');

function populateFilters() {
    // Helper to hide or show the entire filter group based on options availability
    const checkAndToggleVisibility = (options, select) => {
        if (!select) return;

        // Use .closest() to find the parent div with class 'filter-group'
        const filterGroup = select.closest('.filter-group');
        if (!filterGroup) return;

        if (options.length === 0) {
            // Hide the entire filter group if there are no options
            filterGroup.style.display = 'none';
        } else {
            // Ensure the filter group is visible 
            filterGroup.style.display = 'flex'; 
        }
    };

    // 1. Filter out null, undefined, and whitespace-only location strings
    const locations = [...new Set(restraunts
        .map(r => r.location)
        // **FILTERS OUT EMPTY STRINGS/NULL VALUES**
        .filter(loc => loc && String(loc).trim() !== '') 
    )].sort();

    // 2. Filter out null, undefined, and whitespace-only price range strings
    const prices = [...new Set(restraunts
        .map(r => r.price_range)
        // **FILTERS OUT EMPTY STRINGS/NULL VALUES**
        .filter(price => price && String(price).trim() !== '')
    )].sort();

    // 3. Filter out null, undefined, and whitespace-only cuisine strings 
    const cuisines = [...new Set(restraunts
        .flatMap(r => r.cuisine)
        // **FILTERS OUT EMPTY STRINGS/NULL VALUES**
        .filter(cuisine => cuisine && String(cuisine).trim() !== '')
    )].sort();

    // Check and toggle visibility (hides if no valid options exist)
    checkAndToggleVisibility(locations, locationFilter);
    checkAndToggleVisibility(prices, priceFilter);
    checkAndToggleVisibility(cuisines, cuisineFilter);
    
    const addOption = (select, value) => {
        const option = document.createElement('option');
        option.value = value;
        option.textContent = value;
        select.appendChild(option);
    };

    // Prepare dropdowns with the "All" option
    [locationFilter, priceFilter, cuisineFilter].forEach(select => {
        if (select) { // Safety check
            select.innerHTML = '';
            const allOption = document.createElement('option');
            allOption.value = '';
            allOption.textContent = 'All';
            select.appendChild(allOption);
        }
    });

    locations.forEach(loc => addOption(locationFilter, loc));
    prices.forEach(price => addOption(priceFilter, price));
    cuisines.forEach(cuisine => addOption(cuisineFilter, cuisine));
}

/**
 * Reads URL parameters, sets the filter dropdowns, and triggers rendering.
 */
function loadFiltersFromURL() {
    const params = new URLSearchParams(window.location.search);
    const location = params.get('location') || '';
    const price = params.get('price') || '';
    const cuisine = params.get('cuisine') || '';

    if (locationFilter) locationFilter.value = location;
    if (priceFilter) priceFilter.value = price;
    if (cuisineFilter) cuisineFilter.value = cuisine;

    renderRestaurants(location, price, cuisine);
}

/**
 * Updates URL parameters and re-renders the list based on current filter values.
 */
window.applyFilters = function() {
    const location = locationFilter ? locationFilter.value : '';
    const price = priceFilter ? priceFilter.value : '';
    const cuisine = cuisineFilter ? cuisineFilter.value : '';

    const params = new URLSearchParams();
    if (location) params.set('location', location);
    if (price) params.set('price', price);
    if (cuisine) params.set('cuisine', cuisine);

    const newURL = window.location.pathname + '?' + params.toString();
    window.history.pushState({ path: newURL }, '', newURL);

    renderRestaurants(location, price, cuisine);
}

/**
 * Filters the restaurants and renders them to the DOM with links to restraunt_detail.html.
 */
function renderRestaurants(location, price, cuisine) {
    if (!listElement || typeof restraunts === 'undefined') {
        return; 
    }

    let filteredList = restraunts.filter(restaurant => {
        // Exclude the empty template from rendering a card if it has no name
        if (!restaurant.name && !restaurant.slug) return false;
        
        const restaurantLocation = restaurant.location || '';
        const restaurantPrice = restaurant.price_range || '';
        const restaurantCuisines = restaurant.cuisine || [];

        const locationMatch = !location || restaurantLocation === location;
        const priceMatch = !price || restaurantPrice === price;
        const cuisineMatch = !cuisine || restaurantCuisines.includes(cuisine); 
        
        return locationMatch && priceMatch && cuisineMatch;
    });

    listElement.innerHTML = ''; 

    if (filteredList.length === 0) {
        listElement.innerHTML = '<p>No restaurants found matching your criteria. Try different filters.</p>';
        return;
    }

    filteredList.forEach(restaurant => {
        // Link targets the correct detail page
        const link = document.createElement('a');
        link.href = `restraunt_detail.html?slug=${restaurant.slug}`;
        link.style.textDecoration = 'none';
        link.style.color = 'inherit';

        const card = document.createElement('div');
        card.className = 'restaurant-card';
        
        const localeDisplay = restaurant.locale && String(restaurant.locale).trim() !== '' ? restaurant.locale : 'N/A';
        const cuisineTags = (restaurant.cuisine || [])
            .map(c => `<span class="cuisine-tag">${c}</span>`)
            .join('');
        
        card.innerHTML = `
            <h3>${restaurant.name || 'N/A'}</h3>
            <p>📍 Locale: ${localeDisplay} (${restaurant.location || 'Unknown'})</p>
            <p>💰 Price: RM${restaurant.price_range || 'N/A'}</p>
            <p>⭐️ Rating: ${restaurant.average_rating || 'N/A'} (${restaurant.review_count || 0} reviews)</p>
            <p>🥙 Cuisines: ${cuisineTags}</p>
        `;

        link.appendChild(card);
        listElement.appendChild(link);
    });
}

// Functions for reset filters button
window.resetFilters = function() {
    // 1. Resetting the filter fields
    if (locationFilter) locationFilter.value = '';
    if (priceFilter) priceFilter.value = '';
    if (cuisineFilter) cuisineFilter.value = '';

    // 2. Clear all parameters from the URL history state
    const newURL = window.location.pathname;
    window.history.pushState({ path: newURL }, '', newURL);

    // 3. Re-render the list with no filters applied (empty strings)
    renderRestaurants('', '', '');
}

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    // Check if the list element is present (i.e., we are on the listing page)
    if (document.getElementById('restaurant-list')) {
        populateFilters();
        loadFiltersFromURL();
        
        // Explicitly attach event listener to the apply button
        if (applyButton) {
            applyButton.addEventListener('click', window.applyFilters);
        }
    }
});