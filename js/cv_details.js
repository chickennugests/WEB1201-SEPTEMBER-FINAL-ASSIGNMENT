const container = document.getElementById('team-container');

if(cv.length === 0){
    container.innerHTML = '<p style="text-align:center; color:#555;">No team members found.</p>';
} else {
    cv.slice(0, 4).forEach(member => {
        const card = document.createElement('div');
        card.className = 'team-card';
        card.innerHTML = `
            <img src="${member.profile_pic}" alt="Profile picture of ${member.name}">
            <h3>${member.name}</h3>
            <p>${member.details}</p>
            <a href="cv_details.html?profile=${encodeURIComponent(member.slug)}">View CV</a>
        `;
        container.appendChild(card);
    });
}