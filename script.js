const apiUrl = "https://jsonplaceholder.typicode.com/users";
const table = document.getElementById("userTable");
const form = document.getElementById("userForm");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const id = document.getElementById("userId").value;
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;

    if (id === "") {
        // CREATE
        fetch(apiUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email })
        })
        .then(res => res.json())
        .then(data => {
            displayUser(data);
            form.reset();
        });
    } else {
        // UPDATE
        fetch(`${apiUrl}/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email })
        })
        .then(res => res.json())
        .then(() => {
            table.innerHTML = "";
            fetchUsers();
            form.reset();
            document.getElementById("userId").value = "";
        });
    }
});

// READ
function fetchUsers() {
    fetch(apiUrl)
        .then(res => res.json())
        .then(data => {
            table.innerHTML = "";
            data.forEach(user => displayUser(user));
        });
}

function displayUser(user) {
    const row = document.createElement("tr");
    row.innerHTML = `
        <td>${user.name}</td>
        <td>${user.email}</td>
        <td>
            <button onclick="editUser(${user.id}, '${user.name}', '${user.email}')">Edit</button>
            <button onclick="deleteUser(${user.id})">Delete</button>
        </td>
    `;
    table.appendChild(row);
}

// UPDATE (Edit button)
function editUser(id, name, email) {
    document.getElementById("userId").value = id;
    document.getElementById("name").value = name;
    document.getElementById("email").value = email;
}

// DELETE
function deleteUser(id) {
    fetch(`${apiUrl}/${id}`, {
        method: "DELETE"
    })
    .then(() => {
        table.innerHTML = "";
        fetchUsers();
    });
}

fetchUsers();
