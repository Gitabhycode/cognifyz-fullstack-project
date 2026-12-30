
# Cognifyz Full Stack Development Internship – Task 2

## Project Name
Enhanced Smart Contact Portal

## Overview
This project is developed as part of Task 2 of the Cognifyz Technologies Full Stack Development Internship.

The application provides an enhanced contact form with client-side and server-side validation to ensure users submit valid information. Submitted form data is temporarily stored in server memory.

## Features
- Enhanced contact form with multiple fields
- Client-side validation using JavaScript
- Server-side validation using Node.js and Express.js
- Email format validation
- Indian mobile number validation
- Name, subject, and message length validation
- Dynamic success page using EJS
- Temporary server-side storage using an array
- Responsive user interface

## Technologies Used
- HTML5
- CSS3
- JavaScript
- Node.js
- Express.js
- EJS

## Project Structure

```text
TASK-2/
├── public/
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── script.js
├── views/
│   ├── index.ejs
│   └── success.ejs
├── server.js
├── package.json
└── README.md
```

## Installation

Install the project dependencies:

```bash
npm install
```

## Run the Project

```bash
npm run dev
```

Open your browser:

http://localhost:3001

## Validation Rules
- Name must contain at least 3 characters.
- Email must follow a valid email format.
- Phone number must be a valid 10-digit Indian mobile number.
- Subject must contain at least 3 characters.
- Message must contain at least 10 characters.
- All fields are required.

## Temporary Storage
Submitted contact form data is stored temporarily in a server-side JavaScript array.

The data remains available while the server is running and is cleared when the server restarts.

## Learning Outcomes
- Understanding client-side and server-side validation
- Handling form submissions using Express.js
- Working
# Cognifyz Full Stack Development Internship – Task 2

## Project Name
Enhanced Smart Contact Portal

## Overview
This project is developed as part of Task 2 of the Cognifyz Technologies Full Stack Development Internship.

The application provides an enhanced contact form with client-side and server-side validation to ensure users submit valid information. Submitted form data is temporarily stored in server memory.

## Features
- Enhanced contact form with multiple fields
- Client-side validation using JavaScript
- Server-side validation using Node.js and Express.js
- Email format validation
- Indian mobile number validation
- Name, subject, and message length validation
- Dynamic success page using EJS
- Temporary server-side storage using an array
- Responsive user interface

## Technologies Used
- HTML5
- CSS3
- JavaScript
- Node.js
- Express.js
- EJS

## Project Structure

```text
TASK-2/
├── public/
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── script.js
├── views/
│   ├── index.ejs
│   └── success.ejs
├── server.js
├── package.json
└── README.md
```

## Installation

Install the project dependencies:

```bash
npm install
```

## Run the Project

```bash
npm run dev
```

Open your browser:

http://localhost:3001

## Validation Rules
- Name must contain at least 3 characters.
- Email must follow a valid email format.
- Phone number must be a valid 10-digit Indian mobile number.
- Subject must contain at least 3 characters.
- Message must contain at least 10 characters.
- All fields are required.

## Temporary Storage
Submitted contact form data is stored temporarily in a server-side JavaScript array.

The data remains available while the server is running and is cleared when the server restarts.

## Learning Outcomes
- Understanding client-side and server-side validation
- Handling form submissions using Express.js
- Working