# AI Prompts & Collaboration Log

This document records the prompt engineering history, iterative debugging, and AI collaboration used to build the Car Dealership Inventory System.

---

## 1. TDD Backend & Jest Teardown Debugging

### Initial Objective
Set up Jest unit and integration tests for authentication and vehicle management using Test-Driven Development (TDD).

### Prompts Used:
> *"How do I fix `MongoNetworkError: SSL routines: ssl3_read_bytes: tls1 alert internal error` during Jest test execution on Windows?"*

### Response & Refinements:
* **Issue:** Node.js TLS connections were dropping during Jest's fast test suite execution against MongoDB Atlas.
* **Solution:** Configured `tests/setup.js` with `serverSelectionTimeoutMS`, `socketTimeoutMS`, and connection reuse logic. Updated `.env` and verified IP access on MongoDB Atlas.

---

## 2. JWT Middleware & Role-Based Access Control

### Initial Objective
Implement route protection using JWT authentication and an admin-only middleware for restricted actions (adding, deleting, restocking vehicles).

### Prompts Used:
> *"Write JWT authentication and role-based authorization middlewares for Express. Protected routes require a valid token, while delete and restock routes require role === 'admin'."*

### Response & Refinements:
* Created `authMiddleware.js` to extract and verify `Bearer` tokens.
* Created `adminMiddleware.js` to enforce `req.user.role === 'admin'`.
* Connected middlewares to `vehicleRoutes.js` and verified functionality via Jest integration tests.

---

## 3. Frontend Architecture & Vite Tailwind Setup

### Initial Objective
Set up a React single-page application using Vite and Tailwind CSS v4, connecting components to backend REST APIs using Axios.

### Prompts Used:
> *"How to set up Tailwind CSS with Vite React in Tailwind v4?"*
> *"Create React pages for Login, Register, and Dashboard with vehicle search, filter, purchase, add, restock, and delete actions."*

### Response & Refinements:
* Configured `@tailwindcss/vite` plugin inside `vite.config.js` and imported Tailwind in `src/index.css`.
* Created an Axios instance (`api.js`) with request interceptors to automatically attach stored JWT tokens to requests.
* Built responsive UI components for role-based dashboard actions.

---

## 4. Key Learnings & AI Impact
* **Efficiency:** AI dramatically reduced debugging time for Windows-specific Node.js TLS socket timeouts during Jest test execution.
* **TDD Alignment:** Prompting for test files before controller implementations ensured 100% test coverage before writing production code.