# Employee Dashboard

A React application that loads and displays employee data from a public API. Built as part of the FE11 assignment on React component lifecycle and the useEffect hook.

---

## About the Project

The dashboard fetches user data from [JSONPlaceholder](https://jsonplaceholder.typicode.com/users) and displays it in a table. It includes a live clock, search and filter controls, a refresh button, and a keyboard shortcut to refresh data. All side effects are managed with useEffect and cleaned up properly when the component unmounts.

---

## Built With

- React 19
- Vite 8
- JavaScript (ES6+)
- CSS (plain, no framework)

---

## Project Structure

```
assessment-fe11/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/
│   ├── App.css
│   ├── App.jsx
│   ├── Dashboard.css
│   ├── Dashboard.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── eslint.config.js
```

- `main.jsx` — entry point, mounts the React app into the DOM
- `App.jsx` — root component, renders Dashboard
- `Dashboard.jsx` — main component with all logic and UI
- `Dashboard.css` — styles for the dashboard
- `index.css` — global reset and body styles

---

## Features

- Fetches employee data from a public REST API on mount
- Shows a loading indicator while data is being fetched
- Shows an error message if the fetch fails
- Displays employees in a table with ID, name, username, email, company, and city
- Search employees by name in real time
- Filter employees by city using a dropdown
- Stats bar shows total employees and how many are currently visible
- Live clock in the header that updates every second
- Refresh button re-fetches data from the API
- Press `R` on the keyboard to refresh data
- Last refreshed time updates after every successful fetch
- Prevents unnecessary API requests — fetch only runs when explicitly triggered
- Handles component unmounting with an `isMounted` flag to avoid state updates on unmounted components

---

## How to Run

```
npm install
npm run dev
```

Then open `http://localhost:5173` in your browser.
