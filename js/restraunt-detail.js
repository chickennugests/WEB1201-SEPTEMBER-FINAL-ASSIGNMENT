/**
 * Helper function to format time (e.g., 0630 -> 06:30)
 */
function formatTime(time) {
    if (!time) return 'Closed';
    // Ensures time is 4 digits
    time = String(time).padStart(4, '0'); 
    return `${time.substring(0, 2)}:${time.substring(2, 4)}`;
}

/**
 * Generates the HTML for the full weekly operation hours, fitting the new theme structure.
 */
function getHoursHtml(operationHours) {
    if (!operationHours) return '<p>Operation hours not available.</p>';
    
    const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
    
    let html = '';
    days.forEach(day => {
        // Schedule is expected to be an array, but we only check the first entry.
        const schedule = operationHours[day]; 
        let hoursString;
        
        if (schedule && schedule.length > 0) {
            const start = schedule[0].start;
            const end = schedule[0].end;
            
            hoursString = `${formatTime(start)} - ${formatTime(end)}`;
        } else {
            hoursString = 'Closed';
        }

        const displayDay = day.charAt(0).toUpperCase() + day.slice(1);

        // Uses the hours-item class for themed styling (dotted border, spaced content)
        html += `
            <div class="hours-item">
                <span>${displayDay}</span>
                <span>${hoursString}</span>
            </div>
        `;
    });

    // Wrap the list in a div for structural integrity
    return `<div class="hours-list">${html}</div>`;
}


document.addEventListener('DOMContentLoaded', () => {
    // Only run this logic on the detail page (restraunt_detail.html)
    if (!document.getElementById('restaurant-detail')) return;

    const params = new URLSearchParams(window.location.search);
    const slug = params.get('slug');
    const detailElement = document.getElementById('restaurant-detail');
    const titleElement = document.getElementById('detail-title');
    
    const bannerContainer = document.getElementById('restraunt-banner-image');
    const galleryContainer = document.getElementById('gallery-container');
    const galleryGrid = document.getElementById('gallery-grid');
    const bookbtn = document.getElementById('btn-primary-booknow');
    
    if (!slug) {
        detailElement.innerHTML = '<h2 class="restraunt-detailed-section-title">Error: Restaurant slug not provided.</h2>';
        return;
    }

    // 'restraunts' array is available from restraunt.js
    const restaurant = (typeof restraunts !== 'undefined') ? restraunts.find(r => r.slug === slug) : null; 

    if (!restaurant) {
        detailElement.innerHTML = `<h2 class="restraunt-detailed-section-title">Error: Restaurant with slug "${slug}" not found.</h2>`;
        return;
    }

    // --- IMAGE RENDERING LOGIC ---
    
    // Render the Main Banner Image
    if (restaurant.image) {
        bannerContainer.innerHTML = `<img src="${restaurant.image}" alt="${restaurant.name} main banner">`;
    } else {
        // Use a themed placeholder if no image is available
        bannerContainer.innerHTML = `<div style="height: 400px; background: #eee; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-family: 'Oswald', sans-serif; font-size: 2rem; color: #451400;">[Image Placeholder]</div>`;
    }

    // Render the Gallery Images
    if (restaurant.gallery && restaurant.gallery.length > 0) {
        galleryContainer.style.display = 'block';
        
        const galleryHtml = restaurant.gallery.map(imgUrl => 
            `<img src="${imgUrl}" alt="${restaurant.name} gallery image">`
        ).join('');
        
        galleryGrid.innerHTML = galleryHtml;
    } else {
        galleryContainer.style.display = 'none';
    }

    // Render my button :(
    const link = document.createElement('a');
    link.href = `contact.html?slug=${slug}`;
    link.style.textDecoration = 'none';
    link.style.color = 'inherit';
    const parentElement = bookbtn.parentElement;
    parentElement.insertBefore(link, bookbtn);
    link.appendChild(bookbtn);

    // --- DETAIL RENDERING LOGIC (THEMED) ---
    
    titleElement.textContent = `${restaurant.name} | CRFOOD`; // Update browser tab title

    // Create the cuisine tags using the themed class
    const cuisineTags = (restaurant.cuisine || [])
        .map(c => `<span class="restraunt-detailed-cuisine-tag">${c}</span>`)
        .join('');
    
    const operationHoursHtml = getHoursHtml(restaurant.operation_hour);

    // Generate reviews HTML
    const reviewsHtml = (restaurant.reviews || [])
        .map(review => {
            let commentParagraph = '';
            
            if (review.comment && review.comment.trim() !== '') {
                commentParagraph = `<p>${review.comment}</p>`; 
            }
            
            // Generate star rating string
            const stars = '⭐️'.repeat(review.rating || 0);

            return `
                <div class="review-card">
                    <strong>${review.username || 'Anonymous'} - ${stars}</strong>
                    ${commentParagraph} 
                </div>
            `;
        })
        .join('');
        
    // Generate Reviews Section. Use review count for the heading.
    const reviewCount = restaurant.review_count !== undefined ? restaurant.review_count : (restaurant.reviews ? restaurant.reviews.length : 0);
    const reviewsSection = `
        <h2 class="restraunt-detailed-section-title">Reviews (${reviewCount})</h2>
        <div id="reviews-list">
            ${reviewsHtml || '<p>No reviews available yet.</p>'}
        </div>
    `;

    // Generate the final HTML for the detailElement
    detailElement.innerHTML = `
        <div class="detail-header">
            <h1>${restaurant.name || 'Restaurant Name N/A'}</h1>
            <div class="rating-box">
                ⭐️ ${restaurant.average_rating !== undefined ? restaurant.average_rating : 'N/A'} 
                (${reviewCount} Reviews)
            </div>
        </div>
        
        <div class="restraunt-info-grid">
            
            <div class="restraunt-info-area"> 
                <div class="restraunt-info-item" style="margin-top: 20px;">
                    <strong>Cuisines</strong>
                    <p>${cuisineTags || 'N/A'}</p>
                </div>

                <div class="restraunt-info-item" style="margin-top: 20px; margin-bottom: 20px">
                    <strong>Location & Price</strong>
                    <p>📍 ${restaurant.locale || 'N/A'}, ${restaurant.location || 'N/A'}</p>
                    <p>💰 RM${restaurant.price_range || 'N/A'}</p>
                </div>
            </div>

            <div class="hours-area">
                <h2 class="restraunt-detailed-section-title">Operation Hours</h2>
                ${operationHoursHtml}
            </div>
        </div>
        
        ${reviewsSection}
    `;
});