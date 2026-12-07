const savedStudents = localStorage.getItem("students");
let connectedStudents =
    JSON.parse(localStorage.getItem("connectedStudents")) || [];
let students = [
    {
        name: "Arun",
        skill: "Python",
        level: "Intermediate"
    },
    {
        name: "Priya",
        skill: "Web Development",
        level: "Advanced"
    },
    {
        name: "Kavin",
        skill: "UI/UX Design",
        level: "Intermediate"
    }
];
if (savedStudents) {
    students = JSON.parse(savedStudents);
}
let originalStudents = [];
originalStudents = [...students];
function resetStudents() {
    students = [...originalStudents];

    displayStudents(students);
}

function displayStudents(studentList) {

    const container = document.getElementById("student-container");

    container.innerHTML = "";
    document.getElementById("studentCount").textContent =
    "Total Students: " + studentList.length;

    if (studentList.length === 0) {
    container.innerHTML = "<p>No students found for this skill.</p>";
    return;
}

    studentList.forEach(student => {

        container.innerHTML += `
            <div class="student-card">
                <h3>${student.name}</h3>
                <p>Skill: ${student.skill}</p>
                <p>Email: ${student.email || "Not provided"}
                <button onclick="toggleEmail(this)">
                 Hide Email
                 </button>
                 </p>
                <p>Level: <span class="level-badge">${student.level}</span></p>
                <button
    onclick="connectStudent('${student.name}', this)"
    ${connectedStudents.includes(student.name) ? "disabled" : ""}
>
    ${connectedStudents.includes(student.name)
        ? "Request Sent ✓"
        : "Connect"}
</button>
<button onclick="removeStudent('${student.name}')">
    Remove
</button>
<button onclick="editStudent('${student.name}')">
    Edit
</button>
            </div>
        `;
    });
}


function showStudents(skill) {

    const filteredStudents = students.filter(
        student => student.skill.toLowerCase() === skill.toLowerCase()
    );

    displayStudents(filteredStudents);
}
    
function searchStudents() {
    const searchValue = document
        .getElementById("searchInput")
        .value
        .toLowerCase()
        .trim();

    const selectedLevel =
        document.getElementById("levelFilter").value;

    const filteredStudents = students.filter(student =>
        (
            student.name.toLowerCase().includes(searchValue) ||
            student.skill.toLowerCase().includes(searchValue)
        ) &&
        (selectedLevel === "" || student.level === selectedLevel)
    );

    displayStudents(filteredStudents);
}


function filterByLevel() {
    const selectedLevel =
        document.getElementById("levelFilter").value;

    if (selectedLevel === "") {
        displayStudents(students);
        return;
    }

    const filteredStudents = students.filter(student =>
        student.level === selectedLevel
    );

    displayStudents(filteredStudents);
}
function clearSearch() {
    document.getElementById("searchInput").value = "";
    document.getElementById("levelFilter").value = "";

    displayStudents(students);
}

function sortStudentsByName() {
    students.sort((a, b) =>
        a.name.localeCompare(b.name)
    );

    displayStudents(students);
}
function sortStudentsByLevel() {
    const levelOrder = {
        Beginner: 1,
        Intermediate: 2,
        Advanced: 3
    };

    students.sort((a, b) =>
        levelOrder[a.level] - levelOrder[b.level]
    );

    displayStudents(students);
}
function toggleEmail(button) {
    const emailText = button.parentElement;

    if (button.textContent === "Hide Email") {
        emailText.firstChild.textContent = "Email: Hidden ";
        button.textContent = "Show Email";
    } else {
        const studentCard = button.closest(".student-card");
        const studentName = studentCard.querySelector("h3").textContent;

        const student = students.find(s => s.name === studentName);

        emailText.firstChild.textContent =
            "Email: " + (student.email || "Not provided") + " ";

        button.textContent = "Hide Email";
    }
}
function connectStudent(name, button) {

    if (!connectedStudents.includes(name)) {
        connectedStudents.push(name);

        localStorage.setItem(
            "connectedStudents",
            JSON.stringify(connectedStudents)
        );
    }

    button.textContent = "Request Sent ✓";
    button.disabled = true;
}
function removeStudent(name) {

    const confirmRemove = confirm(
        "Are you sure you want to remove this student?"
    );

    if (!confirmRemove) {
        return;
    }

    students = students.filter(student =>
        student.name !== name
    );

    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );

    displayStudents(students);
}

function editStudent(name) {

    alert("Edit button is working!");
    const student = students.find(student =>
        student.name === name
    );
    console.log(student);

    if (!student) return;

    const newName = prompt(
        "Enter new name:",
        student.name
    );

    if (newName === null || newName.trim() === "") {
        return;
    }

    const newEmail = prompt(
        "Enter new email:",
        student.email
    );

    if (newEmail === null || newEmail.trim() === "") {
        return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(newEmail.trim())) {
        alert("Please enter a valid email address!");
        return;
    }

    const emailExists = students.some(s =>
    s !== student &&
    (s.email || "").toLowerCase() === newEmail.trim().toLowerCase()
);

    if (emailExists) {
        alert("This email is already registered!");
        return;
    }
    const nameExists = students.some(s =>
    s !== student &&
    s.name.toLowerCase() === newName.trim().toLowerCase()
);

if (nameExists) {
    alert("This name is already registered!");
    return;
}

    const newSkill = prompt(
        "Enter new skill:",
        student.skill
    );

    if (newSkill === null || newSkill.trim() === "") {
        return;
    }

    const newLevel = prompt(
        "Enter new level (Beginner / Intermediate / Advanced):",
        student.level
    );

    if (newLevel === null || newLevel.trim() === "") {
        return;
    }

    student.name = newName.trim();
    student.email = newEmail.trim();
    student.skill = newSkill.trim();
    student.level = newLevel.trim();

    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );

    displayStudents(students);

    alert("Student details updated successfully!");
}

 
function addStudent() {

    const name = document.getElementById("studentName").value.trim();
    const email = document.getElementById("studentEmail").value.trim();
    const skill = document.getElementById("studentSkill").value.trim();
    const level = document.getElementById("studentLevel").value;

    if (name === "" || email === "" || skill === "") {
    alert("Please enter your name, email and skill!");
    return;
}

const nameExists = students.some(student =>
    student.name.toLowerCase() === name.toLowerCase()
);

if (nameExists) {
    alert("This name is already registered!");
    return;
}
   
if (students.some(student =>
    student.email &&
    student.email.toLowerCase() === email.toLowerCase()
)) {
    alert("This email is already registered!");
    return;
}

    students.push({
    name: name,
    email: email,
    skill: skill,
    level: level
});
    localStorage.setItem("students", JSON.stringify(students));

    alert("Student added successfully!");

    document.getElementById("studentName").value = "";
    document.getElementById("studentEmail").value = "";
    document.getElementById("studentSkill").value = "";

    displayStudents(students);
}
displayStudents(students);
function toggleTheme() {

    document.body.classList.toggle("dark-mode");

    const button = document.getElementById("themeButton");

    if (document.body.classList.contains("dark-mode")) {

        button.textContent = "☀️";

        localStorage.setItem("theme", "dark");

    } else {

        button.textContent = "🌙";

        localStorage.setItem("theme", "light");

    }
}
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {

    document.body.classList.add("dark-mode");

    document.getElementById("themeButton").textContent = "☀️";
}
function goToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

window.onscroll = function() {
    const button = document.getElementById("backToTop");

    if (document.documentElement.scrollTop > 200) {
        button.style.display = "block";
    } else {
        button.style.display = "none";
    }
};

function handleSort() {
    const sortValue = document.getElementById("sortStudents").value;

    if (sortValue === "name") {
        sortStudentsByName();
    } else if (sortValue === "level") {
        sortStudentsByLevel();
    } else {
        searchStudents();
    }
}
