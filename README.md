# Users Directory App

A React app that fetches and displays a list of users from the JSONPlaceholder API.

## Features

- Fetches user data from JSONPlaceholder API using axios
- Displays user cards with name, username, email, phone, website, company, and city
- Responsive grid layout
- Clean, modern styling

## Tech Stack

- React (Vite)
- Axios
- CSS

## Installation

```bash
npm install
```

## Usage

```bash
npm run dev
```

Open the URL shown in the terminal (default: http://localhost:5173).

## Folder Structure

```
src/
├── App.jsx        # Main app component
├── App.css        # App styles
├── UserList.jsx   # User list component with API call
├── index.css      # Global styles
└── main.jsx       # Entry point
```

## API

Uses [JSONPlaceholder](https://jsonplaceholder.typicode.com/users) to fetch user data.
