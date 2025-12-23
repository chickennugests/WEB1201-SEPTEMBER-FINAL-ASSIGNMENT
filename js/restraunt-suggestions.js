// These const are for the buttons (Assumes these elements exist in the HTML)
const suggestionElement = document.getElementById('restraunt-suggestion');

// --- Initialization ---
if (document.getElementById('restraunt-suggestion')) {
        const numSuggestions = 3;
        const totalRestaurants = restraunts.length;

        const uniqueIndices = new Set();
        
        while (uniqueIndices.size < numSuggestions) {
            const randomIndex = Math.floor(Math.random() * totalRestaurants);
            uniqueIndices.add(randomIndex);
        }
    
        const suggestionIndices = Array.from(uniqueIndices);
        const suggestedRestaurants = suggestionIndices.map(index => restraunts[index]);

        // --- Initialization ---
if (document.getElementById('restraunt-suggestion')) {
    const numSuggestions = 3;
    const totalRestaurants = restraunts.length;
    const uniqueIndices = new Set();
    while (uniqueIndices.size < numSuggestions) {
        const randomIndex = Math.floor(Math.random() * totalRestaurants);
        uniqueIndices.add(randomIndex);
    }

    const suggestionIndices = Array.from(uniqueIndices);
    
    const suggestedRestaurants = suggestionIndices.map(index => restraunts[index]);

    if (suggestionElement) {
            suggestionElement.innerHTML = ''; 

            suggestedRestaurants.forEach(restaurant => {
                if (!restaurant || !restaurant.slug) return; 

                const link = document.createElement('a');
                link.href = `restraunt_detail.html?slug=${restaurant.slug}`;
                link.style.textDecoration = 'none';
                link.style.color = 'inherit';

                const card = document.createElement('div');
                card.className = 'restaurant-card restaurant-card-with-image'; 
                
                // *** AMENDMENT STARTS  ***
                if (restaurant.image) {
                    card.style.backgroundImage = `url('${restaurant.image}')`;
                    card.classList.add('has-image'); 
                }
                // *** AMENDMENT ENDS ***
                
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
                suggestionElement.appendChild(link); 
            });
        }
    }
}




