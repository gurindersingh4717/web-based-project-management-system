function login(event) {
    event.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const role = document.getElementById("role").value;

    if (role === "admin") {
        if (username === "admin" && password === "admin123") {
            window.location.href = "admin.html";
        } else {
            alert("Invalid admin credentials");
        }
    } else {
        localStorage.setItem("currentStudent", username);
        window.location.href = "student.html";
    }
}

function submitProject(event) {
    event.preventDefault();

    const title = document.getElementById("projectTitle").value;
    const desc = document.getElementById("projectDesc").value;
    const student = localStorage.getItem("currentStudent");

    const project = {
        student: student,
        title: title,
        desc: desc,
        status: "Pending"
    };

    localStorage.setItem("project", JSON.stringify(project));
    alert("Project submitted successfully");
    displayStatus();
}

function displayStatus() {
    const project = JSON.parse(localStorage.getItem("project"));
    if (project) {
        document.getElementById("statusBox").innerHTML =
            "<b>Status:</b> " + project.status;
    }
}

function loadProjects() {
    const project = JSON.parse(localStorage.getItem("project"));
    if (!project) {
        document.getElementById("projectList").innerText = "No projects submitted.";
        return;
    }

    document.getElementById("projectList").innerHTML = `
        <p><b>Student:</b> ${project.student}</p>
        <p><b>Title:</b> ${project.title}</p>
        <p><b>Description:</b> ${project.desc}</p>
        <p><b>Status:</b> ${project.status}</p>

        <button onclick="updateStatus('Approved')">Approve</button>
        <button onclick="updateStatus('Rejected')">Reject</button>
    `;
}

function updateStatus(status) {
    const project = JSON.parse(localStorage.getItem("project"));
    project.status = status;
    localStorage.setItem("project", JSON.stringify(project));
    loadProjects();
}