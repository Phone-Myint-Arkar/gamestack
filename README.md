# GameStack — Board Game Club Management & Borrowing System

> **School Project Notice:** This project was created as a **School Project** for **DIT205** by **Bready**. It is an academic/coursework web application built for educational purposes and may not be intended for full production deployment without further hardening and testing.

---

## Overview

**GameStack** is a centralized web application designed for a board game club to browse available board games, borrow and return games, and track borrowing history in one place. Its main objective is to replace manual borrowing records with a structured digital system that simplifies game management for both club members and administrators.

---

## Target Users & Roles (RBAC Design)

GameStack uses **Role-Based Access Control (RBAC)** with three hierarchical roles, where each higher role retains all capabilities of the roles below it:

1. **Club Members**
   - Browse the game catalog and see what is currently available.
   - Borrow and return games.
   - View and maintain a personal borrowing history.

2. **Club Staff**
   - Includes all Club Member capabilities.
   - Manage day-to-day borrowing and returning operations.
   - Track active loans and overdue games without relying on manual records.

3. **Club Admin**
   - Includes all Club Member and Club Staff capabilities.
   - Manage users, staff roles, games, and borrowing records.
   - Keep the game catalog, member accounts, and inventory organized in a single system.

---

## Key Features

- **Browse Board Games:** View available board games in the club library and check real-time availability.
- **Borrow & Return Workflow:** Streamlined borrowing and returning flows to replace paper/manual logs.
- **Borrowing History & Loan Tracking:** Track personal borrowing history for members, plus active loans and overdue items for staff/admins.
- **Role-Based Access Control (RBAC):** Distinct access levels for Club Members, Club Staff, and Club Admins.
- **User & Catalog Management:** Administrative tools to organize users, roles, game inventory, and borrowing records.

---

## Current Progress & UI Views

Work in progress covers core user-facing pages:
- **Landing Page**
- **Game Library Page**
- **Game Borrowing Page**
- **Account Creation Page**

---

## Disclaimer

This is a **School Project** developed for course **DIT205** (by **Bready**). Features, data structures, and workflows reflect academic project requirements and ongoing coursework progress.
