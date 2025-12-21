window.addEventListener('DOMContentLoaded', () => {
  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

  if (!loggedInUser) {
    alert("You must be logged in to view your inquiries.");
    window.location.href = "login.html";
    return;
  }

  // Update login/profile links
  const authLinks = document.getElementById("auth-links");
  authLinks.innerHTML = `
    <a href="profile.html">${loggedInUser.name}</a> |
    <a href="#" onclick="logout()">Logout</a>
  `;

  const container = document.getElementById("inquiries-container");
  const allInquiries = JSON.parse(localStorage.getItem("inquiries")) || [];
  const myInquiries = allInquiries.filter(i => i.user === loggedInUser.name);

  if (myInquiries.length === 0) {
    container.innerHTML = "<p>You have not submitted any inquiries yet.</p>";
  } else {
    container.innerHTML = myInquiries.map(i => `
      <div class="restaurant-card">
        <h3>${i.inquiryType} - ${i.restaurant || "N/A"}</h3>
        <p><strong>Date:</strong> ${i.date || "-"}</p>
        <p><strong>Time:</strong> ${i.time || "-"}</p>
        <p><strong>Guests:</strong> ${i.guests || "-"}</p>
        <p><strong>Message:</strong> ${i.message}</p>
        <p><small>Submitted on: ${new Date(i.submittedAt).toLocaleString()}</small></p>
      </div>
    `).join('');
  }
});
