# WishDrop frontend integration notes

This folder is a static frontend only. The user sign-in is a clearly labeled, prefilled demo flow and `assets/session.js` is a temporary UI adapter, **not** a security boundary. Never use the sessionStorage marker, client role, or sample data as proof of identity, approval, or a paid subscription.

## Frontend routes

- `index.html`: public landing, theme collection, shared greeting reveal, and card/quiz workspace entered after the user demo sign-in.
- `portal.html#login`, `#register`, `#forgot`: account forms using sample inputs only. The validated `next` parameter resumes a local service route.
- `portal.html#user/overview`: all user services; `inbox`, `sent`, `liked`, `scheduled`, `create`, `quizzes`, `premium`, `profile`, `settings`.
- `admin.html`: independent demo admin with all management modules. Do not expose sample admin access in production.

## Replace the preview adapters

Connect the real sign-in/registration/session/recovery/logout, user profile and preferences, inbox, wishes, likes/reports, drafts, scheduled reveal, quiz attempts and premium plan endpoints. Replace all sample records and the browser-only preview state with server-authorized data. Use the server session to verify the current identity and enforce ownership and role checks on every API action. Actual payment, moderation, scheduled delivery and anonymous-message forwarding remain backend work. Keep private messages out of URL fragments in the real account system; public share cards in this preview carry their content in the link and have no confidentiality guarantee. Prefer unguessable, revocable opaque card identifiers for production.

Use the displayed forms and demo directory as the UX reference; do not turn the static preview into a production access-control system. No real credentials, payments, or messages are sent by this deployment.
