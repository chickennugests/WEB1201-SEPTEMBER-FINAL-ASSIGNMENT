let users = JSON.parse(localStorage.getItem("users")) || [];

    function showSignup() {
      document.getElementById("login-box").style.display = "none";
      document.getElementById("signup-box").style.display = "block";
    }

    function showLogin() {
      document.getElementById("signup-box").style.display = "none";
      document.getElementById("login-box").style.display = "block";
    }

    function signup() {
      const name = document.getElementById("signup-name").value.trim();
      const email = document.getElementById("signup-email").value.trim();
      const password = document.getElementById("signup-password").value;

      if (!name || !email || !password) {
        alert("Please fill all fields!");
        return;
      }
      
      if (name.length > 20) {
        alert("Username (Full Name) must be 20 characters or fewer!");
        return;
      }
      
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;  
        if (!emailRegex.test(email)) {
        alert("Please enter a valid email address!");
        return;
      }

      // Check if user already exists
      if (users.find(user => user.email === email)) {
        alert("User already exists!");
        return;
      }

      // Save user
      users.push({ name, email, password });
      localStorage.setItem("users", JSON.stringify(users));
      alert("Sign up successful! Now you can login.");
      showLogin();
    }

    function login() {
      const email = document.getElementById("login-email").value.trim();
      const password = document.getElementById("login-password").value;

      const user = users.find(u => u.email === email && u.password === password);

      if (user) {
        alert(`Welcome back, ${user.name}!`);
        //this command can bring back to home page after successfully login
        window.location.href = "index.html"

        // Save logged-in user (so we remember after refresh)
        localStorage.setItem("loggedInUser", JSON.stringify(user));

        // Change the nav from "Login" to "My Profile"
        document.getElementById("auth-links").innerHTML = `
        <a href="profile.html">My Profile (${user.name})</a> | 
        <a href="#" onclick="logout()">Logout</a>`;
        } else {
          alert("Wrong email or password!");
        }
    }

    function logout() {
      localStorage.removeItem("loggedInUser");
      alert("Logged out successfully!");
  
      // Change back to Login/Signup
      document.getElementById("auth-links").innerHTML = `
        <a href="login.html">Login</a> | 
        <a href="#" onclick="showSignup()">Sign Up</a>
      `;
    }

    //Press 'Enter' to submit
    document.addEventListener("keypress", function(e) {
      if (e.key === "Enter") {
        if (document.getElementById("login-box").style.display !== "none") {
          login();
        } else {
          signup();
        }
      }
    });