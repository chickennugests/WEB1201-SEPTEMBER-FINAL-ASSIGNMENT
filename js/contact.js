window.addEventListener('DOMContentLoaded', () => {
  // ---- 1. LOGIN CHECK ----
  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
  if (!loggedInUser) {
    alert("You must be logged in to submit an inquiry.");
    window.location.href = "login.html";
    return;
  }

  // ---- 2. LOGIN LINKS ----
  const authLinks = document.getElementById("auth-links");
  if (loggedInUser) {
    authLinks.innerHTML = `
      <a href="profile.html">${loggedInUser.name}</a> | 
      <a href="#" onclick="logout()">Logout</a>
    `;
  }

  // ---- 3. ELEMENTS ----
  const inquiryRadios = document.querySelectorAll('input[name="inquiry-type"]');
  const guestsWrapper = document.getElementById('guests-wrapper');
  const guestsInput = document.getElementById('guests');
  const dateTimeWrapper = document.getElementById('datetime-wrapper');
  const dateInput = document.getElementById('date');
  const timeInput = document.getElementById('time');
  const restrauntSelectWrapper = document.getElementById('restraunt-select-wrapper');
  const restrauntSelect = document.getElementById('restraunt-select');
  const enquiryForm = document.getElementById('enquiry-form');
  const card = document.getElementById('form-card');

  // ---- 4. DATE MIN TODAY ----
  dateInput.setAttribute("min", new Date().toISOString().split("T")[0]);

  // ---- 5. RESET FIELDS ----
  function resetFields() {
    guestsWrapper.classList.add('hidden');
    dateTimeWrapper.classList.add('hidden');
    restrauntSelectWrapper.classList.add('hidden');

    guestsInput.disabled = true;
    dateInput.disabled = false;
    timeInput.disabled = false;

    guestsInput.value = '';
    dateInput.value = '';
    timeInput.value = '';
  }

  // ---- 6. UPDATE FIELDS BASED ON INQUIRY TYPE ----
  function updateFormFields() {
    const selected = document.querySelector('input[name="inquiry-type"]:checked')?.value;
    resetFields();

    if (selected === 'Reservation' || selected === 'Catering') {
      guestsWrapper.classList.remove('hidden');
      dateTimeWrapper.classList.remove('hidden');
      restrauntSelectWrapper.classList.remove('hidden');

      guestsInput.disabled = false;
      dateInput.disabled = false;
      timeInput.disabled = false;
    }
  }

  inquiryRadios.forEach(radio => radio.addEventListener('change', updateFormFields));
  updateFormFields();

  // ---- 7. POPULATE RESTAURANT SELECT ----
  function populateRestaurantInquiries() {
    if (!Array.isArray(restraunts)) return;

    let html = `<option value="" disabled selected>-- Select a Restaurant (Optional) --</option>`;
    html += `<option value="Not Applicable">-- Not Applicable --</option>`;

    restraunts.forEach(r => {
      const value = r.slug || r.name.replace(/\s+/g, '-').toLowerCase();
      html += `<option value="${value}">${r.name}</option>`;
    });

    restrauntSelect.innerHTML = html;

    const params = new URLSearchParams(window.location.search);
    const slug = params.get('slug');
    if (slug && restraunts.find(r => r.slug === slug)) restrauntSelect.value = slug;
  }
  populateRestaurantInquiries();

  // ---- 8. FORM SUBMISSION ----
  enquiryForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const formData = {
      user: loggedInUser.name,
      email: enquiryForm.email.value,
      phone: enquiryForm.phone.value,
      inquiryType: enquiryForm["inquiry-type"].value,
      restaurant: enquiryForm["restaurant-inquiry"].value,
      guests: enquiryForm.guests.value,
      date: enquiryForm.date.value,
      time: enquiryForm.time.value,
      message: enquiryForm.message.value,
      submittedAt: new Date().toISOString()
    };

    // Save to localStorage
    const inquiries = JSON.parse(localStorage.getItem("inquiries")) || [];
    inquiries.push(formData);
    localStorage.setItem("inquiries", JSON.stringify(inquiries));

    // Show Thank You card
    card.innerHTML = `
      <div class="thank-you-card">
        <h2>Thank You!</h2>
        <p>Your inquiry has been successfully submitted.</p>
        <div class="thank-you-links">
          <a href="contact.html" class="btn-primary-booknow">Submit Another Inquiry</a>
          <a href="inquiries.html" class="btn-primary-booknow">Review Submitted Inquiries</a>
          <a href="index.html" class="btn-primary-booknow home-btn">Return to Home</a>
        </div>
      </div>
    `;
  });
  
});



