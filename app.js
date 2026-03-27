let skills = ["HTML", "CSS", "Python", "C++"];

let projects = [
    {
        title: "Security Cam",
        description: "Linux-based surveillance system",
        deadline: new Date("2026-03-01"),
        image: "project1.jpg"
    },
    {
        title: "Pi-Hole",
        description: "Network-wide ad blocker",
        deadline: new Date("2026-03-10"),
        image: "project2.jpg"
    },
    {
        title: "Media Server",
        description: "Self-hosted streaming system",
        deadline: new Date("2026-03-15"),
        image: "project3.jpg"
    }
];

const navItems = ["summary", "education", "experience", "skills", "projects", "contact"];

const name = "Kelvin";
let hasDownloadedResume = false;
let downloadCount = 0;

$(document).ready(function () {

    $("#greeting").text("Hello! My name is " + name);

    $("#downloadResume").click(function () {
        if (!hasDownloadedResume) {
            alert("Resume is being Downloaded");
            hasDownloadedResume = true;
        }
        downloadCount++;
        $("#downloadCount").text(downloadCount);
    });

    $("#addSkillBtn").click(addSkill);

    $("#skillInput").keydown(function (e) {
        if (e.key === "Enter") addSkill();
        if (e.key === "Escape") $(this).val("");
    });

    $("#sortProjects").click(function () {
        projects.sort((a, b) => a.deadline - b.deadline);
        renderProjects();
    });

    renderSkills();
    renderProjects();
    renderNav();
    loadTables();
});

function renderNav() {
    const nav = $("#dynamicNav");
    nav.empty();

    navItems.forEach(item => {
        nav.append(`<li class="nav-item">
            <a class="nav-link" href="#${item}">${item}</a>
        </li>`);
    });

    $(".nav-link").click(function (e) {
        e.preventDefault();
        const target = $(this).attr("href");

        $("html, body").animate({
            scrollTop: $(target).offset().top
        }, 800);
    });
}

function renderSkills() {
    const container = $("#dynamicSkills");
    container.empty();

    skills.forEach((skill, index) => {
        const card = $(`
            <div class="col-md-3 col-sm-6">
                <div class="card text-center shadow p-2">
                    <h5 class="editable" data-index="${index}">${skill}</h5>
                    <button class="btn btn-danger btn-sm deleteSkill" data-index="${index}">Delete</button>
                </div>
            </div>
        `);

        card.hide().fadeIn();
        container.append(card);
    });
}

function validateSkill(skill, callback) {
    const exists = skills.some(s => s.toLowerCase() === skill.toLowerCase());
    callback(exists);
}

function addSkill() {
    const skill = $("#skillInput").val().trim();
    if (!skill) return;

    validateSkill(skill, function (exists) {
        if (exists) {
            alert("Skill already exists!");
            return;
        }

        skills.push(skill);
        renderSkills();
        $("#skillInput").val("");
    });
}


$(document).on("click", ".deleteSkill", function () {
    const index = $(this).data("index");
    skills.splice(index, 1);
    renderSkills();
});

$(document).on("click", ".editable", function () {
    const index = $(this).data("index");
    const newSkill = prompt("Edit skill:", skills[index]);

    if (newSkill) {
        skills[index] = newSkill;
        renderSkills();
    }
});

function renderProjects() {
    const container = $("#dynamicProjects");
    container.empty();

    projects.forEach(project => {
        const card = $(`
            <div class="col-md-4">
                <div class="card shadow">
                    <img src="${project.image}" class="card-img-top">
                    <div class="card-body">
                        <h5>${project.title}</h5>
                        <p>${project.description}</p>
                        <p><strong>Deadline:</strong> ${project.deadline.toDateString()}</p>
                    </div>
                </div>
            </div>
        `);

        card.hide().slideDown();
        container.append(card);
    });
}

function loadTables() {
    const educationData = [
        ["Northern Arizona University", "Cybersecurity", "2022 - Present"],
        ["Flagstaff High School", "HS Diploma", "2018 - 2022"]
    ];

    const experienceData = [
        ["Twilight Janitorial", "Janitor", "Aug 2025 - Sep 2025"],
        ["Swire Coca-Cola", "Order Builder", "May 2025 - Aug 2025"],
        ["Walmart", "Front End", "Jan 2025 - Apr 2025"]
    ];

    createTable("educationDynamic", ["Institution", "Degree", "Years"], educationData);
    createTable("experienceDynamic", ["Company", "Position", "Duration"], experienceData);
}

function createTable(containerId, headers, data) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const table = document.createElement("table");
    table.className = "table table-striped mt-3";

    const thead = document.createElement("thead");
    thead.innerHTML = `<tr>${headers.map(h => `<th>${h}</th>`).join("")}</tr>`;

    const tbody = document.createElement("tbody");

    data.forEach(rowData => {
        const row = document.createElement("tr");
        rowData.forEach(cellData => {
            const cell = document.createElement("td");
            cell.textContent = cellData;
            row.appendChild(cell);
        });
        tbody.appendChild(row);
    });

    table.appendChild(thead);
    table.appendChild(tbody);
    container.appendChild(table);
}