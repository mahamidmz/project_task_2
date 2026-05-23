# ExamFlow

ExamFlow is a React client for managing mock exams. It contains authentication,
teacher pages, student pages, navigation, configuration, and shared services for
mock API/DB access, storage, logging, and notifications.

## Run

```bash
npm install
npm run dev
```

Demo users:

- `teacher@example.com` / `123456`
- `student@example.com` / `123456`

## Main Features

- Login and register users as teacher or student.
- Teacher can create draft exams, publish exams, and review submissions.
- Student can view published exams and submit answers.
- Configuration page controls semester, passing grade, duration, and notifications.
- Mocking API DB service persists users, exams, submissions, and settings in local storage.
- Logger, Storage, and Notify services are separated from UI components.

More assignment notes and diagrams are in [docs/ASSIGNMENT.md](docs/ASSIGNMENT.md).
