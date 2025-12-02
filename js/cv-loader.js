function loadCV() {
    const urlParams = new URLSearchParams(window.location.search);
    const studentId = urlParams.get('id'); 

    if (!studentId) {
        document.getElementById('profile-heading').textContent = "Error: No Student ID Provided";
        document.getElementById('about-me-info').textContent = "Please navigate back to the team page.";
        return;
    }

    const personData = cv.find(person => person.stu_id === studentId);

    if (!personData) {
        document.getElementById('profile-heading').textContent = "Error: Profile Not Found";
        document.getElementById('about-me-info').textContent = `The profile for ID ${studentId} does not exist in the data source.`;
        return;
    }

    document.getElementById('cv-title').textContent = `CV | ${personData.name}`;

    document.getElementById('person-name').textContent = personData.name;
    document.getElementById('person-details').textContent = personData.details;
    document.getElementById('person-email').textContent = `Email: ${personData.email}`;
    document.getElementById('person-id').textContent = `ID: ${personData.stu_id}`;
    
    const phoneElement = document.getElementById('person-phone');
    phoneElement.textContent = personData.phone ? `Phone: ${personData.phone}` : 'Phone: N/A';

    document.getElementById('profile-photo').src = personData.profile_pic;
    document.getElementById('profile-photo').alt = `${personData.name}'s Profile Photo`;

    document.getElementById('about-me-info').textContent = personData.about_me;

    const skillsList = document.getElementById('skills-list');
    skillsList.innerHTML = ''; 
    personData.skills.forEach(skill => {
        const li = document.createElement('li');
        li.textContent = skill;
        skillsList.appendChild(li);
    });

    const educationSection = document.getElementById('education-section');
    educationSection.innerHTML = '';
    personData.education.forEach(edu => {
        const p = document.createElement('p');
        p.className = 'info education-item';
        p.textContent = edu;
        educationSection.appendChild(p);
    });

    const experienceSection = document.getElementById('experience-section');
    experienceSection.innerHTML = '';
    personData.experience.forEach(exp => {
        const p = document.createElement('p');
        p.className = 'info experience-item';
        p.textContent = exp;
        experienceSection.appendChild(p);
    });
}

window.onload = loadCV;