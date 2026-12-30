# Service Providers

A small page that lists service providers, with search by name and a category filter.

**Built with:** React (Vite), Node.js, Express, SQL (PostgreSQL)

## How to run

Start the API:

```
cd server
npm install
node index.js
```

It runs at http://localhost:5000/providers

In a second terminal, start the page:

```
cd client
npm install
npm run dev
```

Open the link shown, usually http://localhost:5173

## Files

- `server/index.js`: API with 10 sample providers
- `client/src/App.jsx`: cards, search, filter, loading and error messages
- `setup.sql`: creates the table and sample data
- `query.sql`: counts providers in each city
- `testing.md`: 5 test cases and 1 bug report
- `screenshots/`: Postman and SQL results

## Use of AI tools

I used Claude AI for project planning, generating and refining the React frontend, Node.js API and CSS styling. I am familiar with Node.js, SQL and API testing but new to React, so I used this assignment to learn its fundamentals. I set up and ran the project and verified its functionality myself.

## What I would improve

- Store the providers in a database instead of in the code
- Add a city filter
- Improve the design