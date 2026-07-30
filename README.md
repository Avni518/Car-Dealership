# Car Dealership Inventory System

A full-stack, TDD-driven Car Dealership Inventory System built with the MERN stack (MongoDB, Express, React, Node.js) and Tailwind CSS.

## Features
* JWT-based Authentication (Login/Register).
* Role-based Access Control (User vs. Admin).
* Admin capabilities: Add, Delete, and Restock vehicles.
* User capabilities: View, Search, Filter, and Purchase vehicles.
* Fully tested backend using Jest and Supertest.

## How to Run Locally

### 1. Backend Setup
\`\`\`bash
cd backend
npm install
# Ensure .env is configured with PORT, MONGO_URI, and JWT_SECRET
npm run dev
\`\`\`

### 2. Frontend Setup
\`\`\`bash
cd frontend
npm install
npm run dev
\`\`\`

## Test Report
To run the TDD test suite for the backend:
\`\`\`bash
cd backend
npm test
\`\`\`
*(All 3 Test Suites passing 100%)*

## My AI Usage
* **Tools Used:** Google Gemini
* **How I used it:** I used Gemini to troubleshoot Jest test timeouts with MongoDB Atlas, structure my API middlewares (JWT and Admin roles), and generate boilerplate code for the React + Tailwind frontend.
* **Impact on Workflow:** AI significantly sped up my debugging process, especially for tricky asynchronous test teardowns and SSL network errors, allowing me to maintain a strict TDD workflow.

## Application Preview

![Car Dealership Dashboard](./frontend/src/assets/dashboard.png.png)