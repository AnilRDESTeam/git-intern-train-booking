# RailEase — Train Ticket Booking (Session 2 CI/CD Lab Starter)

A lightweight, zero-dependency static web application for practicing **GitHub Actions CI/CD** (Labs 6, 7 & 8).

## Project Structure

- `docs/index.html` — Static booking page and E-Ticket confirmation card (deployed to GitHub Pages in Lab 8).
- `docs/style.css` — Page and ticket styling.
- `docs/booking.js` — Pure fare-calculation and validation functions (edited in Lab 7).
- `docs/app.js` — Browser UI wiring (automatically displays `groupDiscount()` once added in Lab 7).
- `tests/booking.test.js` — Unit tests using Node's built-in test runner (**no `npm install` needed**).

## Try It Locally

1. **Open the web app:** Double-click `docs/index.html` (or open it in your browser).
2. **Run the tests:**
   ```bash
   node --test
   ```

## Facilitator Setup (GitHub Template Repo)

1. Push this repository to a **public** GitHub repository named `gh-intern-train-booking-template`.
2. Open **Settings → General** and check **Template repository**.
3. Interns click **Use this template → Create a new repository** at the start of Session 2 (Lab 6).
