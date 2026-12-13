# 🌐 BINUS @Senayan Club Finder

## 📖 Project Overview

This is a single-page website (pages switch without reloading) that helps students at BINUS @Senayan discover campus clubs, understand what members actually do in them, join or apply, save and compare clubs, start a new club, list an existing club, and (for officers) manage join requests, questions, listings and the club page. It uses a dark and light theme and is built using HTML5, CSS3, and JavaScript, with no frameworks or libraries.

URL Link to website: [Click Here](https://your-username.github.io/your-repository/) (update with your live GitHub Pages URL once deployed)

URL Link to GitHub repository: [Click Here](https://github.com/your-username/your-repository) (update with your repository URL)

> **Note: This website is designed for PC (desktop browsers) only.** Mobile phones and tablets are not supported. See *Device Support* below.

## 🎯 Purpose

The goal of this project is to:

- Give students the honest, detailed information that a club introduction session does not cover: weekly hours, what each role does, skills used, experience level, SAT benefit, member stories, and answers to common questions
- Put joining a club, applying, starting a new club and listing an existing club in one place
- Practice the interface design, prototyping and evaluation process from the Human Computer Interaction course (COMP6800001), and practice structuring, styling and adding behavior to a website using HTML, CSS, and JavaScript

## 👥 Target Audience

This website is designed for:

- [✅] Students at BINUS @Senayan, especially freshmen, who are looking for a club that fits them
- [✅] Students who want to start a new club or list a club that already exists
- [✅] Club officers who handle join requests, questions, club listings, the club description and events

Note: Update the live deployment URL and screenshot paths once your repository is published on GitHub Pages.

## 🛠️ Technologies Used

- HTML5 (semantic structure, accessible ARIA attributes, skip link)
- CSS3 (Flexbox, CSS Grid, Custom Properties for Dark/Light Mode, Media Queries)
- JavaScript (ES6+) (DOM manipulation, hash-based page switching, event delegation, localStorage, FileReader API, form validation)
- No external libraries, frameworks or build tools. Icons are emoji, and the font is Inter if installed, otherwise the system font
- YouTube embed (optional club intro video preview, needs an internet connection when played)

## 📐 Layout & Sections

The website includes the following sections:

- **Top bar** – Logo, back button, Light/Dark mode toggle and student profile button
- **Bottom navigation** – Home, Search, Quick Add (start a club), Inbox (officer inbox with a count) and Me (profile)
- **Home** – "What's New" banner, today's date with the next event, and a menu of tiles (Clubs, My Clubs, Saved, Events, Start a Club, List a Club, Officer Portal, My Profile, FAQ)
- **Clubs** – Tabs for My Clubs, Saved and Browse All Clubs. Search box, vibe filter, Time per week and Status filters, club cards with a Save button, and a "Newly listed clubs" section
- **Club details** – Overview & Roles (role cards with weekly hours, tasks and skills), member story and video preview, Activities & Events, How to Join & FAQ, Contact & Socials, and a Join/Apply form with strict validation and Undo
- **Saved & Compare** – Tick 2 or 3 saved clubs and compare status, vibe, time per week, experience level, SAT benefit, roles, skills and contact side by side
- **Events** – All club events in one list, including events posted by officers
- **Start a Club** – Seven numbered steps, a proposal form with "Approved by" and club image import, and an idea board
- **List a Club** – Form for existing clubs with role cards and skills. Officers approve it before it appears under Clubs
- **Officer Portal** – Join requests, unanswered questions, club listings, handled requests, club description editor and event posting, with Undo
- **FAQ** – Grouped questions and answers
- **Student Profile & Portfolio** – Pop-up to view and edit profile details
- **Chat** – Floating chat button to ask a club (replies are simulated)

## 🖥️ Device Support

This website is **only viable for PC**.

- It is designed and tested for desktop browsers on a laptop or desktop screen
- It was tested in a Chromium-based browser (Google Chrome and Microsoft Edge use this engine)
- Mobile phones and tablets are **not supported**. The stylesheet contains some small-screen rules, but layouts on phones and tablets were not tested and may not display correctly

## 🧪 How to Run Locally

1. Open your code editor (e.g., Visual Studio Code, etc.).
2. In your code editor, open the terminal.
3. Clone the repository:

```
git clone https://github.com/your-username/your-repository.git
```

4. Open `index.html` in your browser, or run the website locally using the Live Server extension in VS Code.

Keep `index.html`, `style.css`, `script.js` and `extras.js` in the same folder.

## 📁 Folder Structure

```
binus-club-hub/
│
├── index.html
├── style.css
├── script.js
├── extras.js
├── screenshots/
└── README.md
```

## ⚠️ Known Limitations

- Everything is saved in the browser only (localStorage). There is no server or database, so a request, listing or saved club exists only on the device where it was made
- The sample clubs, events and answers are placeholders for the prototype
- The club intro video uses a placeholder YouTube link and must be replaced with real videos
- Chat replies are simulated by the code and are not sent to real officers

## 📄 Notes

I used AI assistance to help combine our separate versions of the website into one, restyle it, and add features such as the Start a Club steps, the Officer Portal, Events, FAQ, List a Club, and Save and Compare. [Edit this section so it matches who did what in your team.]

The club directory, club details, registration form, chat, student profile and dark mode button came from our team's original version.

[Add here what your team chose or wrote yourselves, for example the club information, the feature list and the color theme.]

## 📷 Screenshots

<img width="1366" height="820" alt="02-clubs-browse-filters" src="https://github.com/user-attachments/assets/914bfdbf-fddc-4016-bf3a-9f89e5a20d80" />
<img width="1366" height="820" alt="03-club-det<img width="1366" height="820" alt="04-saved-and-compare" src="https://github.com/user-attachments/assets/12c64038-4f53-4b74-a0e0-c063837b003d" />
<img width="1366" height="820" alt="05-start-a-club-steps" src="https://github.com/user-attachments/assets/ea336f26-b3d9-4523-82b3-567b9d1e5b6d" />
<img width="1366" height="820" alt="06-officer-portal" src="https://github.com/user-attachments/assets/4ddd7c2f-2aab-43a2-b4ae-24dbea5bd9f9" />
<img width="1366" height="820" alt="07-faq" src="https://github.com/user-attachments/assets/a0572787-d291-405a-9e7a-76c530bb249e" />
<img width="1366" height="820" alt="08-home-light" src="https://github.com/user-attachments/assets/461b0fbc-6f8c-46d2-81d7-975fec0ca517" />
<img width="1366" height="820" alt="01-home-dark" src="https://github.com/user-attachments/assets/c413c9d9-cbe1-4190-9b04-7201cbd34c25" />
ails-role-cards" src="https://github.com/user-attachments/assets/3bd554e1-4608-40d7-9201-c05f373c50e7" />

