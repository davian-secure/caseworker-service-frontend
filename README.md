# tracking-app

This is a task management app built for the HMCTS DTS Developer Challenge. It helps caseworkers stay on top of their daily tasks with a simple, easy-to-use interface and a reliable backend that keeps everything running smoothly.

# Whats new in v2.0
- **JWT Authentication Integration** Frontend now supports secure login and token-based access to protected API endpoints.
- **User-Specific Task Views** Tasks are filtered and displayed per authenticated user.
- **Improved Error Handling** Displays validation and authentication errors clearly in the UI.

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Compile and Minify for Production

```sh
npm run build
```

### Login
- Navigate to `/login` route.
- Enter valid credentials (demo users available via backend `data.sql`).
- On success, a JWT token is returned and stored in `localStorage`.

    Demo login credentials:

    | Username | Password | Role |
    |----------|----------|------|
    | staff | pass123 | ROLE_STAFF |
    | member | pass123 | ROLE_STAFF |
    | user | pass123 | ROLE_USER |