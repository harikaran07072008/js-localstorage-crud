const STORAGE_KEY = "crud_records_v1";

const form = document.getElementById("record-form");
const formTitle = document.getElementById("form-title");
const nameInput = document.getElementById("name-input");
const emailInput = document.getElementById("email-input");
const roleInput = document.getElementById("role-input");
const submitBtn = document.getElementById("submit-btn");
const cancelBtn = document.getElementById("cancel-btn");
const statusMsg = document.getElementById("status-msg");
const searchInput = document.getElementById("search-input");
const clearBtn = document.getElementById("clear-btn");
const recordCount = document.getElementById("record-count");
const recordsBody = document.getElementById("records-body");
const emptyState = document.getElementById("empty-state");

let records = loadRecords();
let editingId = null;

function loadRecords() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

function saveRecords(nextRecords) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextRecords));
}

function createId() {
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
        return crypto.randomUUID();
    }
    return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function setStatus(message) {
    statusMsg.textContent = message;
}

function resetFormMode() {
    editingId = null;
    form.reset();
    formTitle.textContent = "Add New Record";
    submitBtn.textContent = "Add Record";
    cancelBtn.classList.add("hidden");
}

function startEdit(record) {
    editingId = record.id;
    nameInput.value = record.name;
    emailInput.value = record.email;
    roleInput.value = record.role;
    formTitle.textContent = "Update Record";
    submitBtn.textContent = "Save Changes";
    cancelBtn.classList.remove("hidden");
    setStatus(`Editing "${record.name}"`);
    nameInput.focus();
}

function deleteRecord(id) {
    records = records.filter((item) => item.id !== id);
    saveRecords(records);
    if (editingId === id) {
        resetFormMode();
    }
    setStatus("Record deleted.");
    renderRecords();
}

function renderRecords() {
    const query = searchInput.value.trim().toLowerCase();
    const filtered = records.filter((item) => {
        if (!query) return true;
        return (
            item.name.toLowerCase().includes(query) ||
            item.email.toLowerCase().includes(query) ||
            item.role.toLowerCase().includes(query)
        );
    });

    recordCount.textContent = String(records.length);
    recordsBody.textContent = "";
    emptyState.classList.toggle("hidden", filtered.length > 0);

    filtered.forEach((record, index) => {
        const row = document.createElement("tr");

        const numCell = document.createElement("td");
        numCell.textContent = String(index + 1);

        const nameCell = document.createElement("td");
        nameCell.textContent = record.name;

        const emailCell = document.createElement("td");
        emailCell.textContent = record.email;

        const roleCell = document.createElement("td");
        roleCell.textContent = record.role;

        const actionsCell = document.createElement("td");
        actionsCell.className = "actions-cell";

        const editBtn = document.createElement("button");
        editBtn.type = "button";
        editBtn.className = "btn btn-edit";
        editBtn.textContent = "Edit";
        editBtn.addEventListener("click", () => startEdit(record));

        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.className = "btn btn-delete";
        deleteBtn.textContent = "Delete";
        deleteBtn.addEventListener("click", () => deleteRecord(record.id));

        actionsCell.append(editBtn, deleteBtn);
        row.append(numCell, nameCell, emailCell, roleCell, actionsCell);
        recordsBody.appendChild(row);
    });
}

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const role = roleInput.value.trim();
    if (!name || !email || !role) {
        setStatus("Please fill in all fields.");
        return;
    }

    if (editingId) {
        records = records.map((item) =>
            item.id === editingId ? { ...item, name, email, role } : item
        );
        saveRecords(records);
        resetFormMode();
        setStatus("Record updated.");
    } else {
        records.push({ id: createId(), name, email, role });
        saveRecords(records);
        form.reset();
        setStatus("Record added.");
    }

    renderRecords();
});

cancelBtn.addEventListener("click", () => {
    resetFormMode();
    setStatus("Edit canceled.");
});

searchInput.addEventListener("input", renderRecords);

clearBtn.addEventListener("click", () => {
    records = [];
    saveRecords(records);
    resetFormMode();
    setStatus("All records cleared.");
    renderRecords();
});

renderRecords();
