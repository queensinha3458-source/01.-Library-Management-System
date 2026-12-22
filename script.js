// LibraFlow — LocalStorage Library Management System
const STORAGE_KEY = "libraflow_lms_data_v1";
const FINE_PER_DAY = 10; // BDT 10 per overdue day

const seedData = () => {
  const today = new Date();
  const fmt = (d) => d.toISOString().split("T")[0];
  const addDays = (d, n) => {
    const copy = new Date(d);
    copy.setDate(copy.getDate() + n);
    return copy;
  };

  return {
    books: [
      { id: "b1", title: "Clean Code", author: "Robert C. Martin", category: "Programming", qty: 5, available: 4 },
      { id: "b2", title: "Eloquent JavaScript", author: "Marijn Haverbeke", category: "Programming", qty: 4, available: 3 },
      { id: "b3", title: "Atomic Habits", author: "James Clear", category: "Self-Help", qty: 6, available: 6 },
      { id: "b4", title: "Introduction to Algorithms", author: "CLRS", category: "Computer Science", qty: 3, available: 3 }
    ],
    students: [
      { id: "s1", code: "STU-101", name: "Rafiqul Islam", contact: "rafiq@example.com" },
      { id: "s2", code: "STU-102", name: "Nusrat Jahan", contact: "01700-000000" },
      { id: "s3", code: "STU-103", name: "Tanvir Ahmed", contact: "tanvir@example.com" }
    ],
    transactions: [
      {
        id: "t1",
        bookId: "b1",
        studentId: "s1",
        issueDate: fmt(addDays(today, -10)),
        dueDate: fmt(addDays(today, -3)),
        returnDate: null
      },
      {
        id: "t2",
        bookId: "b2",
        studentId: "s2",
        issueDate: fmt(addDays(today, -2)),
        dueDate: fmt(addDays(today, 5)),
        returnDate: null
      }
    ]
  };
};

let state = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return seedData();
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed.books) && Array.isArray(parsed.students) && Array.isArray(parsed.transactions)) {
      return parsed;
    }
    return seedData();
  } catch {
    return seedData();
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function showToast(msg) {
  const container = document.getElementById("toastContainer");
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(() => el.remove(), 2600);
}

function calcFine(dueDate, returnDate) {
  const end = returnDate ? new Date(returnDate) : new Date();
  const due = new Date(dueDate);
  const diffDays = Math.floor((end.setHours(0,0,0,0) - due.setHours(0,0,0,0)) / (1000 * 60 * 60 * 24));
  return diffDays > 0 ? diffDays * FINE_PER_DAY : 0;
}

function getStatus(tx) {
  if (tx.returnDate) return "Returned";
  return calcFine(tx.dueDate, null) > 0 ? "Overdue" : "Issued";
}

function switchTab(tab) {
  document.querySelectorAll(".tab-section").forEach((s) => s.classList.remove("active"));
  document.querySelectorAll(".nav-btn").forEach((b) => b.classList.remove("active"));
  const target = document.getElementById("tab-" + tab);
  if (target) target.classList.add("active");
  const navBtn = document.querySelector(`.nav-btn[data-tab="${tab}"]`);
  if (navBtn) navBtn.classList.add("active");

  const titles = {
    dashboard: "Dashboard",
    books: "Books Management",
    students: "Student Management",
    issue: "Issue & Return",
    history: "Transaction History"
  };
  document.getElementById("pageTitle").textContent = titles[tab] || "Dashboard";
  document.getElementById("sidebar").classList.remove("open");
}

function renderAll() {
  renderDashboard();
  renderBooks();
  renderStudents();
  renderIssueSelectors();
  renderActiveLoans();
  renderHistory();
}

function renderDashboard() {
  const totalCopies = state.books.reduce((sum, b) => sum + Number(b.qty), 0);
  const availCopies = state.books.reduce((sum, b) => sum + Number(b.available), 0);
  const activeTx = state.transactions.filter((t) => !t.returnDate);
  const overdueTx = activeTx.filter((t) => getStatus(t) === "Overdue");

  document.getElementById("statTotalBooks").textContent = totalCopies;
  document.getElementById("statTotalTitles").textContent = `${state.books.length} titles`;
  document.getElementById("statAvailableBooks").textContent = availCopies;
  document.getElementById("statIssuedBooks").textContent = activeTx.length;
  document.getElementById("statOverdueBooks").textContent = `${overdueTx.length} overdue`;
  document.getElementById("statTotalStudents").textContent = state.students.length;

  const tbody = document.getElementById("recentTransactionsBody");
  const recent = [...state.transactions].reverse().slice(0, 5);
  if (!recent.length) {
    tbody.innerHTML = `<tr><td colspan="5" class="empty-cell">No transactions yet.</td></tr>`;
    return;
  }
  tbody.innerHTML = recent.map((t) => {
    const book = state.books.find((b) => b.id === t.bookId);
    const stu = state.students.find((s) => s.id === t.studentId);
    const status = getStatus(t);
    return `
      <tr>
        <td>${book ? book.title : "Deleted Book"}</td>
        <td>${stu ? stu.name : "Deleted Student"}</td>
        <td>${t.issueDate}</td>
        <td>${t.dueDate}</td>
        <td><span class="badge badge-${status.toLowerCase()}">${status}</span></td>
      </tr>
    `;
  }).join("");
}

function renderBooks() {
  const search = document.getElementById("bookSearch").value.toLowerCase();
  const catFilter = document.getElementById("bookCategoryFilter").value;

  const categories = [...new Set(state.books.map((b) => b.category))];
  const catSelect = document.getElementById("bookCategoryFilter");
  catSelect.innerHTML = `<option value="">All Categories</option>` + categories.map(
    (c) => `<option value="${c}" ${c === catFilter ? "selected" : ""}>${c}</option>`
  ).join("");

  const filtered = state.books.filter((b) => {
    const matchText =
      b.title.toLowerCase().includes(search) ||
      b.author.toLowerCase().includes(search) ||
      b.category.toLowerCase().includes(search);
    const matchCat = !catFilter || b.category === catFilter;
    return matchText && matchCat;
  });

  const tbody = document.getElementById("booksTableBody");
  if (!filtered.length) {
    tbody.innerHTML = `<tr><td colspan="6" class="empty-cell">No books found.</td></tr>`;
    return;
  }
  tbody.innerHTML = filtered.map((b) => `
    <tr>
      <td><strong>${b.title}</strong></td>
      <td>${b.author}</td>
      <td>${b.category}</td>
      <td>${b.qty}</td>
      <td>${b.available}</td>
      <td class="actions-cell">
        <button class="btn btn-sm btn-outline" onclick="editBook('${b.id}')">Edit</button>
        <button class="btn btn-sm btn-danger-outline" onclick="deleteBook('${b.id}')">Delete</button>
      </td>
    </tr>
  `).join("");
}

function renderStudents() {
  const search = document.getElementById("studentSearch").value.toLowerCase();
  const filtered = state.students.filter((s) =>
    s.name.toLowerCase().includes(search) ||
    s.code.toLowerCase().includes(search) ||
    s.contact.toLowerCase().includes(search)
  );

  const tbody = document.getElementById("studentsTableBody");
  if (!filtered.length) {
    tbody.innerHTML = `<tr><td colspan="5" class="empty-cell">No students found.</td></tr>`;
    return;
  }
  tbody.innerHTML = filtered.map((s) => {
    const activeLoans = state.transactions.filter((t) => t.studentId === s.id && !t.returnDate).length;
    return `
      <tr>
        <td>${s.code}</td>
        <td><strong>${s.name}</strong></td>
        <td>${s.contact}</td>
        <td>${activeLoans}</td>
        <td class="actions-cell">
          <button class="btn btn-sm btn-outline" onclick="editStudent('${s.id}')">Edit</button>
          <button class="btn btn-sm btn-danger-outline" onclick="deleteStudent('${s.id}')">Delete</button>
        </td>
      </tr>
    `;
  }).join("");
}

function renderIssueSelectors() {
  const bookSel = document.getElementById("issueBookSelect");
  const stuSel = document.getElementById("issueStudentSelect");

  bookSel.innerHTML = state.books
    .filter((b) => b.available > 0)
    .map((b) => `<option value="${b.id}">${b.title} (${b.available} left)</option>`)
    .join("") || `<option value="">No books available</option>`;

  stuSel.innerHTML = state.students
    .map((s) => `<option value="${s.id}">${s.code} — ${s.name}</option>`)
    .join("") || `<option value="">No students registered</option>`;
}

function renderActiveLoans() {
  const tbody = document.getElementById("activeLoansBody");
  const active = state.transactions.filter((t) => !t.returnDate);
  if (!active.length) {
    tbody.innerHTML = `<tr><td colspan="5" class="empty-cell">No active loans.</td></tr>`;
    return;
  }
  tbody.innerHTML = active.map((t) => {
    const book = state.books.find((b) => b.id === t.bookId);
    const stu = state.students.find((s) => s.id === t.studentId);
    const fine = calcFine(t.dueDate, null);
    return `
      <tr>
        <td>${book ? book.title : "Deleted Book"}</td>
        <td>${stu ? stu.name : "Deleted Student"}</td>
        <td>${t.dueDate}</td>
        <td>${fine > 0 ? `৳${fine}` : "—"}</td>
        <td>
          <button class="btn btn-sm btn-primary" onclick="returnBook('${t.id}')">Return</button>
        </td>
      </tr>
    `;
  }).join("");
}

function renderHistory() {
  const search = document.getElementById("historySearch").value.toLowerCase();
  const statusFilter = document.getElementById("historyStatusFilter").value;

  const rows = [...state.transactions].reverse().filter((t) => {
    const book = state.books.find((b) => b.id === t.bookId);
    const stu = state.students.find((s) => s.id === t.studentId);
    const status = getStatus(t);
    const text = `${book?.title || ""} ${stu?.name || ""}`.toLowerCase();
    return text.includes(search) && (!statusFilter || status === statusFilter);
  });

  const tbody = document.getElementById("historyTableBody");
  if (!rows.length) {
    tbody.innerHTML = `<tr><td colspan="7" class="empty-cell">No matching records.</td></tr>`;
    return;
  }
  tbody.innerHTML = rows.map((t) => {
    const book = state.books.find((b) => b.id === t.bookId);
    const stu = state.students.find((s) => s.id === t.studentId);
    const status = getStatus(t);
    const fine = calcFine(t.dueDate, t.returnDate);
    return `
      <tr>
        <td>${book ? book.title : "Deleted Book"}</td>
        <td>${stu ? stu.name : "Deleted Student"}</td>
        <td>${t.issueDate}</td>
        <td>${t.dueDate}</td>
        <td>${t.returnDate || "—"}</td>
        <td>${fine > 0 ? `৳${fine}` : "—"}</td>
        <td><span class="badge badge-${status.toLowerCase()}">${status}</span></td>
      </tr>
    `;
  }).join("");
}

// CRUD Handlers
window.editBook = (id) => {
  const b = state.books.find((x) => x.id === id);
  if (!b) return;
  document.getElementById("bookModalTitle").textContent = "Edit Book";
  document.getElementById("bookIdInput").value = b.id;
  document.getElementById("bookTitleInput").value = b.title;
  document.getElementById("bookAuthorInput").value = b.author;
  document.getElementById("bookCategoryInput").value = b.category;
  document.getElementById("bookQtyInput").value = b.qty;
  document.getElementById("bookModal").classList.add("open");
};

window.deleteBook = (id) => {
  const activeLoan = state.transactions.some((t) => t.bookId === id && !t.returnDate);
  if (activeLoan) {
    showToast("Cannot delete a book that is currently issued.");
    return;
  }
  if (!confirm("Delete this book?")) return;
  state.books = state.books.filter((b) => b.id !== id);
  saveState();
  renderAll();
  showToast("Book deleted.");
};

window.editStudent = (id) => {
  const s = state.students.find((x) => x.id === id);
  if (!s) return;
  document.getElementById("studentModalTitle").textContent = "Edit Student";
  document.getElementById("studentDocIdInput").value = s.id;
  document.getElementById("studentCodeInput").value = s.code;
  document.getElementById("studentNameInput").value = s.name;
  document.getElementById("studentContactInput").value = s.contact;
  document.getElementById("studentModal").classList.add("open");
};

window.deleteStudent = (id) => {
  const activeLoan = state.transactions.some((t) => t.studentId === id && !t.returnDate);
  if (activeLoan) {
    showToast("Cannot delete a student with active book loans.");
    return;
  }
  if (!confirm("Delete this student?")) return;
  state.students = state.students.filter((s) => s.id !== id);
  saveState();
  renderAll();
  showToast("Student deleted.");
};

window.returnBook = (txId) => {
  const tx = state.transactions.find((t) => t.id === txId);
  if (!tx || tx.returnDate) return;
  tx.returnDate = new Date().toISOString().split("T")[0];
  const book = state.books.find((b) => b.id === tx.bookId);
  if (book) book.available = Math.min(book.qty, book.available + 1);
  saveState();
  renderAll();
  showToast("Book returned successfully.");
};

// Event Listeners
document.querySelectorAll(".nav-btn").forEach((btn) =>
  btn.addEventListener("click", () => switchTab(btn.dataset.tab))
);

document.querySelectorAll("[data-goto]").forEach((btn) =>
  btn.addEventListener("click", () => switchTab(btn.dataset.goto))
);

document.querySelectorAll("[data-close]").forEach((btn) =>
  btn.addEventListener("click", () =>
    document.getElementById(btn.dataset.close).classList.remove("open")
  )
);

document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("sidebar").classList.toggle("open");
});

document.getElementById("quickIssueBtn").addEventListener("click", () => switchTab("issue"));

document.getElementById("openAddBookModal").addEventListener("click", () => {
  document.getElementById("bookModalTitle").textContent = "Add Book";
  document.getElementById("bookForm").reset();
  document.getElementById("bookIdInput").value = "";
  document.getElementById("bookModal").classList.add("open");
});

document.getElementById("openAddStudentModal").addEventListener("click", () => {
  document.getElementById("studentModalTitle").textContent = "Add Student";
  document.getElementById("studentForm").reset();
  document.getElementById("studentDocIdInput").value = "";
  document.getElementById("studentModal").classList.add("open");
});

document.getElementById("bookForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const id = document.getElementById("bookIdInput").value;
  const title = document.getElementById("bookTitleInput").value.trim();
  const author = document.getElementById("bookAuthorInput").value.trim();
  const category = document.getElementById("bookCategoryInput").value.trim();
  const qty = Math.max(1, Number(document.getElementById("bookQtyInput").value));

  if (id) {
    const b = state.books.find((x) => x.id === id);
    const issued = b.qty - b.available;
    b.title = title;
    b.author = author;
    b.category = category;
    b.qty = Math.max(qty, issued);
    b.available = b.qty - issued;
    showToast("Book updated.");
  } else {
    state.books.push({
      id: "b" + Date.now(),
      title,
      author,
      category,
      qty,
      available: qty
    });
    showToast("Book added.");
  }
  saveState();
  renderAll();
  document.getElementById("bookModal").classList.remove("open");
});

document.getElementById("studentForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const id = document.getElementById("studentDocIdInput").value;
  const code = document.getElementById("studentCodeInput").value.trim();
  const name = document.getElementById("studentNameInput").value.trim();
  const contact = document.getElementById("studentContactInput").value.trim();

  if (id) {
    const s = state.students.find((x) => x.id === id);
    s.code = code;
    s.name = name;
    s.contact = contact;
    showToast("Student updated.");
  } else {
    state.students.push({ id: "s" + Date.now(), code, name, contact });
    showToast("Student added.");
  }
  saveState();
  renderAll();
  document.getElementById("studentModal").classList.remove("open");
});

document.getElementById("issueForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const bookId = document.getElementById("issueBookSelect").value;
  const studentId = document.getElementById("issueStudentSelect").value;
  const issueDate = document.getElementById("issueDateInput").value;
  const dueDate = document.getElementById("dueDateInput").value;

  const book = state.books.find((b) => b.id === bookId);
  if (!book || book.available <= 0) {
    showToast("Selected book is out of stock.");
    return;
  }
  if (!studentId) {
    showToast("Please select a student.");
    return;
  }
  book.available -= 1;
  state.transactions.push({
    id: "t" + Date.now(),
    bookId,
    studentId,
    issueDate,
    dueDate,
    returnDate: null
  });
  saveState();
  renderAll();
  showToast("Book issued successfully.");
});

document.getElementById("bookSearch").addEventListener("input", renderBooks);
document.getElementById("bookCategoryFilter").addEventListener("change", renderBooks);
document.getElementById("studentSearch").addEventListener("input", renderStudents);
document.getElementById("historySearch").addEventListener("input", renderHistory);
document.getElementById("historyStatusFilter").addEventListener("change", renderHistory);

document.getElementById("themeToggle").addEventListener("click", () => {
  const html = document.documentElement;
  const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
  html.setAttribute("data-theme", next);
  document.getElementById("themeToggle").textContent = next === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode";
});

document.getElementById("resetDemoBtn").addEventListener("click", () => {
  if (!confirm("Reset all data back to demo records?")) return;
  state = seedData();
  saveState();
  renderAll();
  showToast("Demo data restored.");
});

document.getElementById("exportJsonBtn").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "libraflow-backup.json";
  a.click();
  URL.revokeObjectURL(url);
});

document.getElementById("importJsonInput").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      if (Array.isArray(parsed.books) && Array.isArray(parsed.students) && Array.isArray(parsed.transactions)) {
        state = parsed;
        saveState();
        renderAll();
        showToast("Backup imported successfully.");
      } else {
        showToast("Invalid JSON structure.");
      }
    } catch {
      showToast("Failed to parse JSON file.");
    }
  };
  reader.readAsText(file);
  e.target.value = "";
});

// Init dates & render
const now = new Date();
const nextWeek = new Date(now);
nextWeek.setDate(nextWeek.getDate() + 7);
document.getElementById("issueDateInput").value = now.toISOString().split("T")[0];
document.getElementById("dueDateInput").value = nextWeek.toISOString().split("T")[0];
renderAll();
