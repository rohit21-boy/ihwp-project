# IHWP – Integral Health & Wellness Portal

A simple, college-ready web project built with only HTML, CSS, and vanilla JavaScript. It provides login/registration, user profile management, prakriti assessment (physical and mental), personalized results, diet chart, yoga routine, and a daily schedule generator.

No server required – everything runs locally in the browser using localStorage.

## Features

- Login and new user registration (localStorage)
- User profile with personal details and wellness goal
- Prakriti assessment:
  - Physical: Vata/Pitta/Kapha
  - Mental: Sattva/Rajas/Tamas
- Personalized result summary with strengths and tips
- Diet chart tailored to physical and mental types
- Yoga routine tailored to physical and mental types
- Daily schedule generator based on prakriti and goal

## File Structure

- `index.html`: Landing page with login and registration
- `auth.js`: Local authentication and profile storage
- `dashboard.html` + `dashboard.js`: Profile editing and quick links
- `results.html` + `assessment.js`: Assessment form and results logic
- `diet-chart.html`: Personalized diet recommendations
- `yoga-routine.html`: Personalized yoga routine
- `schedule.html`: Daily schedule generator
- `styles.css`: Global styles
- `README.md`: This file

## How to Run

1. Open `index.html` in any modern browser (Chrome/Edge/Firefox).
2. Register a new user, or login if already registered.
3. Go to Dashboard → fill your profile.
4. Open Results → take the assessment → save.
5. Explore Diet, Yoga, and Schedule pages. Content personalizes instantly.

Tip: Since this is purely client-side, data persists per browser using localStorage.

## Notes for Evaluation

- Accessibility: Labelled inputs, focus styles, semantic HTML, ARIA live regions.
- Architecture: Lightweight modules; `IHWPAuth` handles auth/profile; `IHWPA` handles assessment.
- Privacy: No external storage; data remains on the user’s device.
- Extensibility ideas:
  - Add export/import of user data (JSON)
  - Add water intake tracker and habit streaks
  - Add charts for progress over time

## Disclaimer

This project is for educational purposes only and not a substitute for medical advice.
