# src/components/Auth/

Authentication components for user login and registration.

## Components

### `Login.jsx`
Sign-in form with email and password fields. Uses `useAuth().signIn()` for authentication. Shows error messages on failure and provides a toggle to switch to the signup form.

### `SignUp.jsx`
Registration form with name, email, and password fields. Uses `useAuth().signUp()` to create accounts. After successful signup, shows a confirmation message directing the user to check their email (Supabase sends a confirmation link).

## Styles
`Auth.css` contains shared styles for both auth forms, including the card layout, form inputs, error messages, and the toggle button between login/signup views.
