# MUN War Room Lite

## 🌍 What is this project?

This project is a web application built for Model United Nations (MUN) crisis committees. It acts like a personal “war room” where a delegate can track ongoing crisis updates and plan their responses in an organized way.

---

## 🧠 What is MUN (Model United Nations)?

Model United Nations is a simulation of the United Nations where students take on the roles of country representatives and debate real-world issues.

In normal committees, discussions are structured. But in **crisis committees**, things are very different:
- Events unfold rapidly
- New updates (called crises) are introduced frequently
- Delegates must react quickly and strategically

It becomes chaotic very fast.

---

## ❗ The Problem

In a crisis committee, delegates face a few major issues:

- **Information overload**  
  Multiple crisis updates are announced, and it becomes difficult to track everything.

- **Lack of structure**  
  Delegates often write directives (solutions/actions) on paper or scattered notes.

- **Time pressure**  
  Decisions need to be made quickly, but there is no organized system to manage information.

- **Poor coordination**  
  Without a clear system, it’s hard to align actions with evolving situations.

---

## 💡 The Idea Behind This Project

I wanted to build a simple system where a delegate could:

- See all crisis updates in one place  
- Track what is happening in real-time (within the simulation)  
- Write and manage their directives clearly  
- Have a structured “thinking space” instead of chaos  

This is where **MUN War Room Lite** comes in.

---

## ⚙️ What the App Does

### 🔐 Authentication
- Users can sign up and log in
- Each user gets their own session and data

---

### 🚨 Crisis Feed
- Displays crisis updates stored in the database
- Each crisis includes:
  - Title
  - Description
  - Urgency level (Low / Medium / High)

This simulates how a chair introduces new developments in a crisis committee.

---

### 📝 Directive System
- Users can create directives (their actions/solutions)
- Each directive includes:
  - Title
  - Description
  - Category (Military / Economic / Cyber)

- Users can:
  - View their directives
  - Delete them

---

### 📊 Dashboard
- Combines everything in one place:
  - Crisis updates
  - Directive management
  - User information

---

## 🧠 How It Works (Simple Explanation)

- The frontend is built using React  
- Firebase is used for:
  - Authentication (login/signup)
  - Firestore database (storing crises and directives)

When the dashboard loads:
- It fetches crisis data from Firestore
- It fetches directives specific to the logged-in user
- Everything is rendered dynamically

---

## ⚛️ React Concepts Used

- **useState** → managing form inputs and UI state  
- **useEffect** → fetching data from Firestore  
- **Context API** → managing global authentication state  
- **Controlled Components** → handling user input forms  
- **Conditional Rendering** → protecting routes and UI logic  
- **Component Structure** → reusable and modular design  

---

## 🏗️ Tech Stack

- React (Vite)
- React Router
- Firebase Authentication
- Firestore Database

---

## 🔧 How to Run the Project

1. Clone the repository  
2. Install dependencies:
3. Add your Firebase config in:src/services/firebase.js
4. Run the app:npm run dev

---

## 🚀 Future Improvements

If I had more time, I would:
- Add real-time updates without refresh
- Build an admin panel for chairs to push crisis updates
- Integrate external APIs for more dynamic simulations
- Improve UI/UX design

---

## 🎯 Final Thought

This project is not just about displaying data.  
It is about bringing **structure to a chaotic decision-making environment**.

In a crisis committee, clarity is power.  
This app is built to provide exactly that.
