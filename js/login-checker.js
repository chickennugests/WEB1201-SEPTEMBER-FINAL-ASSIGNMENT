window.onload = function() {
            const loggedInUser = localStorage.getItem("loggedInUser");
            
            
            const authLinks = document.getElementById("auth-links");
            
         
            const mobileAuthLi = document.getElementById("mobile-auth-li");

            if (loggedInUser) {
                const user = JSON.parse(loggedInUser);
                
                
                if (authLinks) {
                    authLinks.innerHTML = `
                        <a href="profile.html" style="color: var(--chipotle-brown); text-decoration: none;">My Profile (${user.name})</a> | 
                        <a href="#" onclick="logout()" style="color: var(--chipotle-brown); text-decoration: none;">Logout</a>
                    `;
                }

                
                if (mobileAuthLi) {
                    mobileAuthLi.innerHTML = `
                        <a href="profile.html" style="margin-bottom: 15px;">MY PROFILE (${user.name})</a>
                        <a href="#" onclick="logout()">LOGOUT</a>
                    `;
                }
            }
        };

        function toggleSidebar() {
            const sidebar = document.getElementById('sidebar');
            const overlay = document.getElementById('sidebar-overlay');
            sidebar.classList.toggle('active');
            overlay.classList.toggle('active');
        }

        
