# Predictor App

Hiring-efficiency web app for SMEs (demo company: KTCC), recruiter-only.

## Run in VS Code
1. File > Open Folder... > choose `predictor-app`
2. Press **F5** and select **Launch Chrome**. VS Code starts the local server and opens the app at http://localhost:5500.

Alternatively, install the **Live Server** extension and choose **Open with Live Server**, or use `npm start` if Node.js is installed.

## Structure
- `index.html`   page skeleton with logo header
- `assets/logo.svg`, `assets/favicon.svg`   app logo
- `css/styles.css`  theme and components
- `js/data.js`   state, sample data, ROLE_REQ (role requirements) and EMP (employees)
- `js/model.js`  predictions, tips and `evaluate()` (qualified / not qualified)
- `js/views.js`  HTML for each screen
- `js/app.js`    render loop, events, start-up

## Tabs
Overview, Predict, Employees (list + full details + work experience + qualification), Benefits.

## Add an employee
Copy one object in `EMP` in `js/data.js`. `role` must be one of the keys in `ROLE_REQ`.

## Demo login
Any mobile number starting with 6-9 (10 digits), and any 4-digit code.
