window.addEventListener('DOMContentLoaded', () => {
    const loggedInUserJSON = localStorage.getItem('loggedInUser');
    const user = JSON.parse(loggedInUserJSON);

    document.getElementById('user-name').textContent = user.name;
    document.getElementById('user-email').textContent = user.email;
    document.getElementById('greeting').textContent = `Welcome back, ${user.name}!`;
});