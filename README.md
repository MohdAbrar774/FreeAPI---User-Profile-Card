# FreeAPI User Profile Card

A simple React and Vite application that fetches random user data from FreeAPI
and displays each user in a clean profile card layout.

## Features

- Fetches random users from the FreeAPI public API
- Displays user profile image, name, email, age, gender, location, phone, and nationality
- Includes loading and error states
- Supports searching profiles by name, email, gender, or location
- Can refresh the profile list or retry after a failed request
- Uses a responsive card grid
- Styled with a dark and light warm neutral theme

## Tech Stack

- React
- Vite
- CSS
- FreeAPI

## API Used

```txt
https://api.freeapi.app/api/v1/public/randomusers
```

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Run lint checks:

```bash
npm run lint
```

## Project Structure

```txt
FreeAPI - User Profile Card/
├── component/
│   └── UserCard.jsx
├── src/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── package.json
└── README.md
```

## Notes

The app keeps the logic straightforward: `App.jsx` handles fetching data and
`UserCard.jsx` handles displaying each user.
