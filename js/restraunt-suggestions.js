// These const are for the buttons (Assumes these elements exist in the HTML)
const suggestionElement = document.getElementById('restraunt-suggestion');

// --- Initialization ---
if (document.getElementById('restraunt-suggestion')) {
        const numSuggestions = 3;
        const totalRestaurants = restraunts.length;
        
        // 1. Create a set to store unique indices
        const uniqueIndices = new Set();
        
        // 2. Loop until we have 3 unique indices
        while (uniqueIndices.size < numSuggestions) {
            // Generate a random index between 0 (inclusive) and totalRestaurants (exclusive)
            const randomIndex = Math.floor(Math.random() * totalRestaurants);
            
            // Add the index to the Set. Sets only store unique values.
            uniqueIndices.add(randomIndex);
        }
        
        // 3. Convert the Set of unique indices back to an Array
        const suggestionIndices = Array.from(uniqueIndices);
        
        // 4. Map the indices to the actual restaurant objects
        const suggestedRestaurants = suggestionIndices.map(index => restraunts[index]);

        // 5. Display the results (replace with your actual DOM manipulation)
        // console.log('Suggested Restaurants:', suggestedRestaurants);

        // --- Initialization ---
if (document.getElementById('restraunt-suggestion')) {
    const numSuggestions = 3;
    const totalRestaurants = restraunts.length;
    
    // 1. Create a set to store unique indices
    const uniqueIndices = new Set();
    
    // 2. Loop until we have 3 unique indices
    while (uniqueIndices.size < numSuggestions) {
        // Generate a random index between 0 (inclusive) and totalRestaurants (exclusive)
        const randomIndex = Math.floor(Math.random() * totalRestaurants);
        
        // Add the index to the Set. Sets only store unique values.
        uniqueIndices.add(randomIndex);
    }
    
    // 3. Convert the Set of unique indices back to an Array
    const suggestionIndices = Array.from(uniqueIndices);
    
    // 4. Map the indices to the actual restaurant objects
    const suggestedRestaurants = suggestionIndices.map(index => restraunts[index]);

    // 5. Display the results (CORRECTED DOM MANIPULATION)

    if (suggestionElement) {
            // Clear any existing content first
            suggestionElement.innerHTML = ''; 

            // Iterate over the array of 3 unique suggested restaurants
            suggestedRestaurants.forEach(restaurant => {
                // Check to make sure the suggested restaurant object is valid (not undefined or missing slug)
                if (!restaurant || !restaurant.slug) return; 

                const link = document.createElement('a');
                // Use the slug from the current 'restaurant' object in the loop
                link.href = `restraunt_detail.html?slug=${restaurant.slug}`;
                link.style.textDecoration = 'none';
                link.style.color = 'inherit';

                const card = document.createElement('div');
                // Use a different class if you want suggestions to look different, otherwise reuse 'restaurant-card'
                card.className = 'restaurant-card restaurant-card-with-image'; 
                
                // *** AMENDMENT STARTS HERE ***
                if (restaurant.image) {
                    // Set the image as a background for the card
                    card.style.backgroundImage = `url('${restaurant.image}')`;
                    // Optional: You might want to remove the default card background color in CSS 
                    // and add a transparent text overlay to ensure text is readable over the image.
                    card.classList.add('has-image'); 
                }
                // *** AMENDMENT ENDS HERE ***
                
                const localeDisplay = restaurant.locale && String(restaurant.locale).trim() !== '' ? restaurant.locale : 'N/A';
                const cuisineTags = (restaurant.cuisine || [])
                    .map(c => `<span class="cuisine-tag">${c}</span>`)
                    .join('');
                
                card.innerHTML = `
                    <div class="card-overlay">
                        <h3>${restaurant.name || 'N/A'}</h3>
                        <p>📍 Locale: ${localeDisplay} (${restaurant.location || 'Unknown'})</p>
                        <p>💰 Price: RM${restaurant.price_range || 'N/A'}</p>
                        <p>⭐️ Rating: ${restaurant.average_rating || 'N/A'} (${restaurant.review_count || 0} reviews)</p>
                        <p>🥙 Cuisines: ${cuisineTags}</p>
                    </div>
                `;

                link.appendChild(card);
                suggestionElement.appendChild(link); // Append the card link to the suggestion element
            });
        }
    }
}




