<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=4F46E5&height=200&section=header&text=LibraFlow&fontSize=60&fontColor=ffffff&desc=Library%20Management%20System&descAlignY=62" width="100%" alt="LibraFlow — Library Management System" />

**Books, students, loans and fines, all managed right in your browser.**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

[Features](#-features) • [How It Works](#-how-it-works) • [Quick Start](#-quick-start) • [Roadmap](#-roadmap)

</div>

---

## ✨ Features

<table>
<tr>
<td width="50%" valign="top">

### 📊 Dashboard
Live counts of total, available and issued copies, overdue loans and students, plus the five latest transactions.

</td>
<td width="50%" valign="top">

### 📖 Books
Add, edit, delete, search and filter by category. Books on loan are protected from deletion.

</td>
</tr>
<tr>
<td valign="top">

### 👥 Students
Manage members and see each one's active loans. Students with unreturned books cannot be deleted.

</td>
<td valign="top">

### 🔁 Issue & Return
Issue with a default 7-day due date, return in one click, and keep stock updated automatically.

</td>
</tr>
<tr>
<td valign="top">

### 🕒 History
Search every transaction and filter by Issued, Overdue or Returned.

</td>
<td valign="top">

### 🎨 Experience
Light and dark themes, mobile-friendly layout, JSON backup and restore, and demo data reset.

</td>
</tr>
</table>

---

## 🔄 How It Works

```mermaid
flowchart LR
    A[📖 Add Book] --> C[🔁 Issue Book]
    B[👤 Register Student] --> C
    C --> D{Returned by due date?}
    D -- Yes --> E[✅ No Fine]
    D -- No --> F[⚠️ ৳10 per day]
```

---

## 🚀 Quick Start

No installation or build step is needed.

```bash
git clone https://github.com/queensinha3458-source/01.-Library-Management-System.git
cd 01.-Library-Management-System
```

Open `index.html` in a modern browser. Sample data is loaded on first run.

<details>
<summary><b>🌐 Deploy with GitHub Pages</b></summary>
<br>

1. Go to **Settings → Pages**.
2. Choose **Deploy from a branch**.
3. Select `main` and `/ (root)`, then click **Save**.

</details>

<details>
<summary><b>📁 Project Structure</b></summary>
<br>

| File         | Purpose                        |
|--------------|--------------------------------|
| `index.html` | Layout, views and modals       |
| `style.css`  | Themes and responsive styles   |
| `script.js`  | App logic, rendering, storage  |
| `README.md`  | Documentation                  |

</details>

<details>
<summary><b>⚠️ Known Limitations</b></summary>
<br>

- Data stays in the current browser (`localStorage`). Clearing site data removes it.
- There is no login or user role system.
- The theme choice resets on reload.
- Input and imported files are not sanitized, so only import backups you trust.
- Dates are calculated in UTC, so they may differ from your local date near midnight.

</details>

---

## 🎯 Roadmap

- [ ] Sanitize user input and imported data
- [ ] Use local time for dates
- [ ] Remember the selected theme
- [ ] Add admin authentication
- [ ] Add a backend and database

---

<div align="center">

### 🤝 Contributions are welcome

Fork the repository, create a branch and open a pull request.

**Made by [queensinha3458-source](https://github.com/queensinha3458-source)**

⭐ Star this repository if you find it useful

</div>
