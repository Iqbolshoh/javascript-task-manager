# ✨ TaskNova — JavaScript Task Manager

A small, dark-themed to-do app for the browser. ✅ Type a task, press **Add**, click it to mark it done and remove it with one click. Your list is saved in `localStorage`, so it is still there after a reload. There is no account and no server.

Plain **HTML, CSS and JavaScript**. No build step, no install. ⚡

<p align="left">
  <img src="https://img.shields.io/badge/HTML5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-%23F7DF1C.svg?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Storage-localStorage-0ea5e9.svg?style=for-the-badge" alt="localStorage">
  <img src="https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge" alt="MIT License">
</p>

## 📚 Table of Contents

- [✨ Features](#-features)
- [📸 Screenshots](#-screenshots)
- [🧭 How to Use](#-how-to-use)
- [🚀 Getting Started](#-getting-started)
- [🗂 Structure](#-structure)
- [🛠 Tech Stack](#-tech-stack)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)
- [📬 Connect with Me](#-connect-with-me)

## ✨ Features

- ➕ **Add a task** with the **Add** button or the **Enter** key; empty input is ignored.
- ✅ **Mark as done** by clicking a task: it gets crossed out and dimmed. Click again to undo.
- ❌ **Delete** any task with its **X** button.
- 💾 **Saved in `localStorage`:** the list survives a reload and is shared by the home page and the app page. A damaged saved value never breaks the page.
- 🔒 **Safe rendering:** task text is always shown as plain text, typed HTML never runs.
- 🏠 **Landing page** with a hero section; **Get Started** jumps to the workspace card.
- 📄 **Five pages** with one shared header: Home, App, About, Features and Contact (the current page is highlighted).
- 📱 **Responsive** from 390 px phones to wide desktops, in a dark gradient theme with a blurred sticky header and glass-style cards.

## 📸 Screenshots

### 🖥 Desktop

| Home page | Home with tasks (one done) |
| :---: | :---: |
| ![Home](./screenshots/desktop-index.webp) | ![Home with tasks](./screenshots/desktop-index-tasks.webp) |

| App page (empty) | App page (same saved list) |
| :---: | :---: |
| ![App page empty](./screenshots/desktop-app.webp) | ![App page with tasks](./screenshots/desktop-app-tasks.webp) |

| About | Features | Contact |
| :---: | :---: | :---: |
| ![About](./screenshots/desktop-about.webp) | ![Features](./screenshots/desktop-features.webp) | ![Contact](./screenshots/desktop-contact.webp) |

### 📱 Mobile (390 px)

| Home | Home with tasks | App, typing a task |
| :---: | :---: | :---: |
| <img src="./screenshots/mobile-index.webp" alt="Mobile home" width="240"> | <img src="./screenshots/mobile-index-tasks.webp" alt="Mobile home with tasks" width="240"> | <img src="./screenshots/mobile-app-typing.webp" alt="Mobile app typing" width="240"> |

| About | Features | Contact |
| :---: | :---: | :---: |
| <img src="./screenshots/mobile-about.webp" alt="Mobile about" width="240"> | <img src="./screenshots/mobile-features.webp" alt="Mobile features" width="240"> | <img src="./screenshots/mobile-contact.webp" alt="Mobile contact" width="240"> |

## 🧭 How to Use

1. ✍️ Type a task into **Enter your task...**.
2. ➕ Press **Add** or **Enter**. The task appears in the list.
3. ✅ Click the task text to mark it done (click again to undo).
4. ❌ Press **X** to delete it.
5. 🔁 Reload the page or open **App**: the same list is still there.

## 🚀 Getting Started

```bash
git clone https://github.com/Iqbolshoh/javascript-task-manager.git
cd javascript-task-manager
```

Then open `index.html` in a browser, or serve the folder locally:

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## 🗂 Structure

```
javascript-task-manager/
├── index.html      # Landing page: header, hero, workspace card, footer
├── app.html        # Standalone task manager page
├── about.html      # About page
├── features.html   # Feature list
├── contact.html    # Contact page
├── style.css       # Dark theme, header, hero, cards, list and mobile styles
├── script.js       # Tasks state, localStorage, add / toggle / delete
├── screenshots/    # README images (WebP)
├── LICENSE
└── README.md
```

## 🛠 Tech Stack

| Technology | Purpose |
| --- | --- |
| 🧱 HTML5 | Page structure |
| 🎨 CSS3 | Dark gradient theme, glass cards, sticky header, responsive rules |
| ⚙️ Vanilla JavaScript | Task logic and rendering |
| 💾 localStorage API | Keeping tasks in the browser |

## 🤝 Contributing

🎯 Ideas and pull requests are welcome. Some directions:

- ✏️ Editing an existing task
- 🏷 Categories or priorities
- 📅 Due dates and reminders
- 🔎 Filters: all, active, done

Fork the repo, create a branch, commit your change and open a pull request.

## 📄 License

This project is released under the [MIT License](./LICENSE).

## 📬 Connect with Me

💬 I love meeting new people and discussing tech, business, and creative ideas. Let's connect! You can reach me on these platforms:

<div align="center">

[![Website](https://img.shields.io/badge/Website-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://iqbolshoh.uz)
[![Gmail](https://img.shields.io/badge/Gmail-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:iilhomjonov777@gmail.com)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/iqbolshoh)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/iqbolshoh)
[![Telegram](https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/+998997799333)
[![WhatsApp](https://img.shields.io/badge/WhatsApp-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://wa.me/998997799333)
[![Instagram](https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://instagram.com/iqbolshoh.dev)
[![X](https://img.shields.io/badge/X-000000?style=for-the-badge&logo=x&logoColor=white)](https://x.com/iqbolshoh_dev)
[![YouTube](https://img.shields.io/badge/YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@iqbolshoh_dev)

</div>
