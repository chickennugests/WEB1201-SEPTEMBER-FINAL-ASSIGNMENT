
const params = new URLSearchParams(window.location.search);
const profileSlug = params.get("profile");

const profile = cv.find(member => member.slug === profileSlug);

if (profile) {
    document.title = `CV | ${profile.name}`;

    document.getElementById("profile-photo").src = profile.profile_pic;
    document.getElementById("person-name").textContent = profile.name;
    document.getElementById("person-details").textContent = profile.details;
    document.getElementById("person-email").textContent = "Email: " + profile.email;
    document.getElementById("person-id").textContent = "ID: " + profile.stu_id;

    document.getElementById("about-me-info").textContent = profile.about_me;

    const skillsList = document.getElementById("skills-list");
    profile.skills.forEach(skill => {
        const li = document.createElement("li");
        li.textContent = skill;
        skillsList.appendChild(li);
    });

    const eduSection = document.getElementById("education-section");
    profile.education.forEach(edu => {
        const div = document.createElement("div");
        div.className = "education-item";
        div.textContent = edu;
        eduSection.appendChild(div);
    });

    const expSection = document.getElementById("experience-section");
    profile.experience.forEach(exp => {
        const div = document.createElement("div");
        div.className = "experience-item";
        div.textContent = exp;
        expSection.appendChild(div);
    });

} else {
    document.body.innerHTML = "<h2 style='text-align:center;margin-top:50px;'>Profile Not Found</h2>";
}
