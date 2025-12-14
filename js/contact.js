window.addEventListener('DOMContentLoaded', () => {
  const inquiryRadios = document.querySelectorAll('input[name="inquiry-type"]');
  const guestsInput = document.getElementById('guests');
  const guestsWrapper = document.getElementById('guests-wrapper');
  const restrauntSelectWrapper = document.getElementById('restraunt-select-wrapper');
  const restrauntSelect = document.getElementById('restraunt-select');
  
  const dateInput = document.getElementById('date');
  const timeInput = document.getElementById('time');
  const dateTimeWrapper = document.getElementById('datetime-wrapper');

  // Set min date to today
  const today = new Date().toISOString().split("T")[0];
  dateInput.setAttribute("min", today);

  function resetFields() {
    guestsWrapper.classList.add('hidden');
    dateTimeWrapper.classList.add('hidden');
    restrauntSelectWrapper.classList.add('hidden'); 

    guestsInput.disabled = true;
    dateInput.disabled = true;
    timeInput.disabled = true;

    guestsInput.value = '';
    dateInput.value = '';
    timeInput.value = '';
  }

  function updateFormFields() {
    const selected = document.querySelector('input[name="inquiry-type"]:checked')?.value;
    resetFields();

    if (selected === 'Reservation') {
      guestsWrapper.classList.remove('hidden');
      dateTimeWrapper.classList.remove('hidden');

      guestsInput.disabled = false;
      dateInput.disabled = false;
      timeInput.disabled = false;

    } else if (selected === 'Catering') {
      guestsWrapper.classList.remove('hidden');
      dateTimeWrapper.classList.remove('hidden');
      dateInput.disabled = false;
      timeInput.disabled = false;
      guestsInput.disabled = false;
    }
  }
  
  function populateRestaurantInquiries() {
    if (typeof restraunts === 'undefined' || !Array.isArray(restraunts)) {
        console.error("Restaurant data (restraunts array) is not available.");
        return;
    }
    
    const selectElement = document.getElementById('restraunt-select'); 
    if (!selectElement) {
        console.error("Target select element #restraunt-select not found.");
        return;
    }

    let html = '';
    
    html += `<option value="" disabled selected>-- Select a Restaurant (Optional) --</option>`;
    html += `<option value="Not Applicable">-- Not Applicable --</option>`;

    restraunts.forEach(restaurant => {
        const restaurantName = restaurant.name || 'Unknown Restaurant';
        const value = restaurant.slug || restaurantName.replace(/\s+/g, '-').toLowerCase(); 
        
        html += `<option value="${value}">${restaurantName}</option>`;
    });
    
    selectElement.innerHTML += html; 
    
    console.log("Finished populating restaurant inquiries into SELECT dropdown.");

      const params = new URLSearchParams(window.location.search);
      const slug = params.get('slug');
      if (!slug) {
        console.log("No slug was provided, just assume user is going to contact team for :D")
        return;
      } else {
        const restaurant = (typeof restraunts !== 'undefined') ? restraunts.find(r => r.slug === slug) : null;
        restrauntSelect.value = slug;
      }
  }
  
  inquiryRadios.forEach(radio => radio.addEventListener('change', updateFormFields));
  updateFormFields();
  populateRestaurantInquiries();

  // Form submission
  const enquiryForm = document.getElementById('enquiry-form');
  const card = document.getElementById('form-card');

  enquiryForm.addEventListener('submit', function(e) {
    e.preventDefault();
    card.style.opacity = "0";

    setTimeout(() => {

      // TODO: REMOVE IN LINE STYLING MOVE TO CSS FILE

        card.innerHTML = `
            <div style="text-align:center; padding:40px;">
                <h2 style="font-family:'Oswald'; color:#451400; font-size:40px;">
                    Thank You!
                </h2>
                <p style="font-size:18px; margin:10px 0 20px;">
                    Your inquiry has been successfully submitted.
                </p>

                <a href="contact.html"
                   style="display:inline-block; margin-top:20px; background:#451400; color:white; padding:14px 26px; border-radius:10px; font-size:18px; font-weight:600; text-decoration:none;">
                    Submit Another Inquiry
                </a>

                <br><br>

                <a href="inquiries.html"
                   style="display:inline-block; margin-top:20px; background:#451400; color:white; padding:14px 26px; border-radius:10px; font-size:18px; font-weight:600; text-decoration:none;">
                    Review Submitted Inquiries
                </a>

                <br><br>

                <a href="index.html"
                   style="display:inline-block; background:#A81612; color:white; padding:14px 26px; border-radius:10px; font-size:18px; font-weight:600; text-decoration:none;">
                    Return to Home
                </a>
            </div>
        `;
        card.style.opacity = "1";
    }, 300);
  });
});

/* 

  Heres my attempt to code some urlsearchparam to be carried forward from booking restraunt_detail

*/

document.addEventListener('DOMContentLoaded', () => {

});