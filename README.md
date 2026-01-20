# 🔐 Auth Project (Node.js)

Simple backend authentication system using vanilla Node.js.

## ✨ Features
- Login validation
- Account lock after 3 failed attempts
- Login history tracking
- Filter login history by username & status

## 📂 Project Structure
auth-project/
│
├── data/
│   ├── users.js              # data user
│   └── loginHistory.js       # data history login
│
├── service/
│   ├── authService.js        # logic login
│   └── historyService.js     # logic ambil history
│
├── index.js                  # entry point / runner
│
├── README.md                 
├── .gitignore
└── package.json


## ▶️ How to Run
``bash
node index.js or npm start


🧠 Purpose
This project is built to understand:
-Backend logic
-Authentication flow
-Modular JavaScript structure


👤 Author

Ardhika
GitHub: @arrdhh