
const params = new URLSearchParams(window.location.search);
const slug = params.get("profile");
const person = cv.find(p => p.slug === slug);

if (!person) {
    document.body.innerHTML = "<h1>Profile Not Found</h1>";
    throw new Error("Profile not found");
}

document.getElementById("cv-title").innerText = `CV | ${person.name}`;
document.getElementById("person-name").innerText = person.name;
document.getElementById("person-details").innerText = person.details;
document.getElementById("profile-photo").src = person.profile_pic;
document.getElementById("person-email").innerText = "Email: " + person.email;
document.getElementById("person-phone").innerText = "Phone: N/A";
document.getElementById("person-id").innerText = "ID: " + person.stu_id;
document.getElementById("about-me-info").innerText = person.about_me;

const skillsList = document.getElementById("skills-list");
skillsList.innerHTML = "";
person.skills.forEach(skill => {
    const li = document.createElement("li");
    li.innerText = skill;
    skillsList.appendChild(li);
});

const eduSection = document.getElementById("education-section");
eduSection.innerHTML = "";
person.education.forEach(e => {
    const div = document.createElement("div");
    div.className = "education-item";
    div.innerText = e;
    eduSection.appendChild(div);
});

const expSection = document.getElementById("experience-section");
expSection.innerHTML = "";
person.experience.forEach(ex => {
    const div = document.createElement("div");
    div.className = "experience-item";
    div.innerText = ex;
    expSection.appendChild(div);
});
