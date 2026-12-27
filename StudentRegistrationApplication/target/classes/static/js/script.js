const API_URL = "/api/students";

function showMessage(element, message, isError = false) {
    if (!element) return;
    element.textContent = message;
    element.classList.toggle("error", isError);
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[char]);
}

async function readError(response) {
    try {
        const data = await response.json();
        return data.message || data.detail || data.error || "Request failed. Please check your details.";
    } catch {
        return "Request failed. Please check your details and try again.";
    }
}

// Registration and Update form
document.addEventListener("DOMContentLoaded", async () => {
    const form = document.getElementById("studentForm");
    if (form) {
        const params = new URLSearchParams(window.location.search);
        const editId = params.get("edit");
        const message = document.getElementById("message");

        if (editId) {
            document.getElementById("formTitle").textContent = "Update Student Details";
            document.getElementById("submitBtn").textContent = "Update Student";
            try {
                const response = await fetch(`${API_URL}/${editId}`);
                if (!response.ok) throw new Error(await readError(response));
                const student = await response.json();
                ["name", "email", "phone", "gender", "course", "address"].forEach(key => {
                    document.getElementById(key).value = student[key] ?? "";
                });
            } catch (error) {
                showMessage(message, error.message, true);
                document.getElementById("submitBtn").disabled = true;
            }
        }

        form.addEventListener("submit", async event => {
            event.preventDefault();
            const student = {
                name: document.getElementById("name").value.trim(),
                email: document.getElementById("email").value.trim(),
                phone: document.getElementById("phone").value.trim(),
                gender: document.getElementById("gender").value,
                course: document.getElementById("course").value,
                address: document.getElementById("address").value.trim()
            };

            const submitBtn = document.getElementById("submitBtn");
            submitBtn.disabled = true;
            showMessage(message, "Saving student...");

            try {
                const response = await fetch(editId ? `${API_URL}/${editId}` : API_URL, {
                    method: editId ? "PUT" : "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(student)
                });

                if (!response.ok) throw new Error(await readError(response));

                alert(editId ? "Student updated successfully!" : "Student registered successfully!");
                window.location.href = "students.html";
            } catch (error) {
                showMessage(message, error.message, true);
                submitBtn.disabled = false;
            }
        });
    }

    if (document.getElementById("studentTable")) {
        await displayStudents();
        document.getElementById("searchInput").addEventListener("input", displayStudents);
    }
});

// Display and search students
async function displayStudents() {
    const table = document.getElementById("studentTable");
    if (!table) return;

    table.innerHTML = '<tr><td colspan="8" class="empty">Loading...</td></tr>';

    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error(await readError(response));
        const students = await response.json();

        const search = (document.getElementById("searchInput")?.value || "").toLowerCase();
        const filtered = students.filter(student =>
            [student.name, student.email, student.course]
                .some(value => String(value || "").toLowerCase().includes(search))
        );

        if (filtered.length === 0) {
            table.innerHTML = '<tr><td colspan="8" class="empty">No student records found.</td></tr>';
            return;
        }

        table.innerHTML = filtered.map(student => `
            <tr>
                <td>${student.id}</td>
                <td>${escapeHTML(student.name)}</td>
                <td>${escapeHTML(student.email)}</td>
                <td>${escapeHTML(student.phone)}</td>
                <td>${escapeHTML(student.gender)}</td>
                <td>${escapeHTML(student.course)}</td>
                <td>${escapeHTML(student.address)}</td>
                <td>
                    <button class="edit-btn" onclick="editStudent(${student.id})">Edit</button>
                    <button class="delete-btn" onclick="deleteStudent(${student.id})">Delete</button>
                </td>
            </tr>
        `).join("");
    } catch (error) {
        table.innerHTML = `<tr><td colspan="8" class="empty">${escapeHTML(error.message)}</td></tr>`;
    }
}

function editStudent(id) {
    window.location.href = `register.html?edit=${encodeURIComponent(id)}`;
}

async function deleteStudent(id) {
    if (!confirm("Are you sure you want to delete this student?")) return;

    try {
        const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
        if (!response.ok) throw new Error(await readError(response));
        await displayStudents();
    } catch (error) {
        alert(error.message);
    }
}
