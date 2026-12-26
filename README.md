 # 📚 LibraFlow — Library Management System

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![No Backend](https://img.shields.io/badge/Backend-None-4F46E5)

A clean, responsive library management web app for tracking books, students, loans, returns and overdue fines. It is built with **HTML, CSS and vanilla JavaScript**, with no framework, build step or server.

---

## ✨ Features

### 📊 Dashboard
- Total, available and issued copies at a glance
- Overdue loan and registered student counts
- Five most recent transactions

### 📖 Book Management
- Add, edit and delete books
- Search by title, author or category, and filter by category
- Books with active loans cannot be deleted

### 👥 Student Management
- Add, edit and delete students
- Search by name, student ID or contact
- Active loan count per student
- Students with unreturned books cannot be deleted

### 🔄 Issue & Return
- Issue any book that has copies available
- Issue date defaults to today, due date to 7 days later
- One-click return that updates stock
- Automatic overdue fine of **৳10 per day**

### 🕒 History
- Full transaction log with issue, due and return dates
- Search by book or student name
- Filter by **Issued**, **Overdue** or **Returned**

### ⚙️ General
- Light and dark themes
- Responsive layout with a collapsible sidebar on mobile
- JSON export and import for backups
- One-click reset to demo data

---

## 🛠️ Tech Stack

| Layer     | Technology                                      |
|-----------|-------------------------------------------------|
| Structure | HTML5                                           |
| Styling   | CSS3 (custom properties, Flexbox, Grid)         |
| Logic     | Vanilla JavaScript (ES6+)                       |
| Storage   | Browser `localStorage`                          |

---

## 🚀 Getting Started

You only need a modern web browser.

```bash
git clone https://github.com/queensinha3458-source/01.-Library-Management-System.git
cd 01.-Library-Management-System
```

Then open `index.html` in your browser.

---

## 📝 Usage

1. Add your books under **Books**.
2. Register members under **Students**.
3. Lend a book from **Issue & Return**.
4. Click **Return** when the book comes back.
5. Use **Export JSON** regularly to back up your records.

The app starts with sample books, students and loans so you can try it immediately.

---

## 📁 Project Structure

```text
01.-Library-Management-System/
├── index.html    # Layout, views and modals
├── style.css     # Themes and responsive styles
├── script.js     # App logic, rendering and storage
└── README.md     # Project documentation
```

---

## 🌐 Deploy with GitHub Pages

1. Open the repository's **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select `main` and `/ (root)`, then click **Save**.

---

## ⚠️ Limitations

This project is intended for learning and demonstration.

- Data is stored only in the current browser. Clearing site data removes it.
- There is no login or user role system.
- The theme choice resets when the page is reloaded.
- User input and imported files are not sanitized, so only import backups you trust.
- Dates are calculated in UTC, so they may differ from your local date near midnight.

---

## 🗺️ Roadmap

- [ ] Sanitize user input and imported data
- [ ] Use local time for dates
- [ ] Remember the selected theme
- [ ] Add admin authentication
- [ ] Add a backend and database

---

## 🤝 Contributing

Contributions are welcome. Fork the repository, create a feature branch, commit your changes and open a pull request.

---

## 👤 Author

[**queensinha3458-source**](https://github.com/queensinha3458-source)

⭐ If you find this project useful, consider giving it a star.
