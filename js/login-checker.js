window.onload = function() {
    const loggedInUser = localStorage.getItem("loggedInUser");
    
        // Find the auth links area (must have id="auth-links")
    const authLinks = document.getElementById("auth-links");
    
    if (loggedInUser) {
    const user = JSON.parse(loggedInUser);
    authLinks.innerHTML = `
        <a href="profile.html" style="color: var(--chipotle-brown); text-decoration: none;">My Profile (${user.name})</a> | 
        <a href="#" onclick="logout()" style="color: var(--chipotle-brown); text-decoration: none;">Logout</a>
        `;
    }
    // If not logged in → it stays as "Login | Sign Up" (default)
};