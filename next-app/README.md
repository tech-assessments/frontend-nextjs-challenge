# Next.js Users Management App

This project is a small user management application developed using **Next.js (App Router)** as part of a frontend technical assignment.

The main purpose of this task is to demonstrate clean frontend architecture, proper usage of modern Next.js features, and attention to scalability and maintainability.

---

## 🚀 Tech Stack

- Next.js 13+ (App Router)
- React
- JavaScript (ES6+)
- Bootstrap

---

## 📁 Project Structure

```
app/
 ├─ layout.js
 ├─ page.js
 ├─ loading.js
 ├─ error.js
 └─ users/
     ├─ page.js
     ├─ create/page.js
     ├─ edit/[id]/page.js
     └─ [id]/page.js

components/
 ├─ layout/
 │   └─ Header.js
 ├─ users/
 │   ├─ UsersList.js
 │   ├─ User.js
 │   ├─ DeleteUser.js
 │   ├─ SearchAndFilters.js
 │   └─ Loading.js
 ├─ common/
 │   └─ BackButton.js
 ├─ libraries/
 │   └─ Bootstrap.js
 └─ utils/
     ├─ fetch.js
     └─ alert.js
```

---

## ✨ Features

- Users list page with reusable components
- Dynamic routing for user details (`/users/[id]`)
- Create and edit user functionality
- Delete user with confirmation alert
- Search and filter functionality
- Global and local loading states
- Global error handling

---

## 🧠 Architectural Decisions

- App Router is used to leverage file-based routing and built-in loading/error handling
- React Suspense is used to manage async loading states at route and component levels
- UI components are separated from business logic to improve readability and maintainability
- Shared utilities are extracted for cleaner and reusable logic

---

## 🔄 Data Fetching

All API calls are centralized in a reusable utility (`utils/fetch.js`) to ensure consistency and simplify future changes.

---

## 🧪 Error & Loading Handling

- `app/loading.js` handles global loading states
- `app/error.js` acts as a global error boundary
- Component-level loading indicators are used where necessary

---

## ▶️ Run the Project

```bash
npm install
npm run dev
```

Open the app at:

```
http://localhost:3000
```

---

## 📝 Notes

The project is structured with scalability in mind and can be easily extended with features such as pagination, authentication, or API replacement without significant refactoring.

---

## 🙌 Thank You

Thank you for reviewing this assignment.
I would be happy to explain any implementation details if needed.
