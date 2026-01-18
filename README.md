to do's:

backend:

admin panel:

Start with /admin route in the main site (simpler).
Use JWT in headers, helmet, rate limiting, HTTPS.
Block /admin from search engines.

frontend:

structure tree:
components/ → reusable components only.
pages/ → React Router “pages” that render components.
context/ → global state like admin login, uploaded files, etc.
routes/ → all route definitions in one place (/, /admin/login, /admin/dashboard).
services/ → handles API calls (uploads, login, etc.)
utils/ → helper functions, e.g., JWT token checks, auth logic.
Tailwind → used everywhere; CSS modules only for complex component styling.
Admin panel → lives under its own components/pages (/admin/login and /admin/dashboard).


