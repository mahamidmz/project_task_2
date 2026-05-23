# Project Task 2 Notes

## Client Modules

- `AuthLoginRegister`: handles login/register flows and calls the mock API service.
- `TeacherPages`: implemented by `TeacherDashboard`, where teachers create and publish exams.
- `StudentsPages`: implemented by `StudentDashboard`, where students view and submit exams.
- `NavigationMenu`: switches between student, teacher, and configuration pages.
- `ConfigurationService`: stores runtime settings such as semester and passing grade.
- `MockingApiDbService`: acts as the client-side API and database layer.
- Recommended services: `LoggerService`, `StorageService`, `NotifyService`.

## Use Cases

```mermaid
flowchart LR
  Visitor((Visitor))
  Student((Student))
  Teacher((Teacher))

  Visitor --> Register[Register account]
  Visitor --> Login[Login]
  Login --> Student
  Login --> Teacher

  Student --> ViewExams[View published exams]
  Student --> SubmitExam[Submit exam]
  Student --> ViewStatus[View submission state]

  Teacher --> CreateExam[Create exam]
  Teacher --> PublishExam[Publish exam]
  Teacher --> ReviewSubmissions[Review submissions]
  Teacher --> UpdateConfig[Update configuration]
```

## Components Hierarchy

```mermaid
flowchart TD
  App --> AuthLoginRegister
  App --> NavigationMenu
  App --> StudentDashboard
  App --> TeacherDashboard
  App --> ConfigurationPanel

  App --> ConfigurationService
  App --> MockingApiDbService
  App --> StorageService
  App --> LoggerService
  App --> NotifyService

  StudentDashboard --> MockingApiDbService
  TeacherDashboard --> MockingApiDbService
  ConfigurationPanel --> ConfigurationService
```

## UML for Code

```mermaid
classDiagram
  class App {
    currentUser
    activePage
    settings
    handleAuthenticated()
    handleLogout()
    handleSettingsChange()
  }

  class AuthLoginRegister {
    mode
    form
    handleSubmit()
  }

  class TeacherDashboard {
    form
    exams
    handleSubmit()
    publishExam()
  }

  class StudentDashboard {
    exams
    submissions
    submitExam()
  }

  class ConfigurationPanel {
    form
    handleChange()
  }

  class MockingApiDbService {
    login()
    register()
    getAllExams()
    getPublishedExams()
    createExam()
    publishExam()
    submitExam()
  }

  class StorageService {
    get()
    set()
    remove()
    clear()
  }

  class LoggerService {
    info()
    warn()
    error()
    list()
  }

  class NotifyService {
    subscribe()
    success()
    info()
    error()
  }

  App --> AuthLoginRegister
  App --> TeacherDashboard
  App --> StudentDashboard
  App --> ConfigurationPanel
  App --> MockingApiDbService
  MockingApiDbService --> StorageService
  MockingApiDbService --> LoggerService
  App --> NotifyService
```

## Main Entities Used by DB Mocking

```mermaid
erDiagram
  USER ||--o{ SUBMISSION : creates
  EXAM ||--o{ SUBMISSION : receives

  USER {
    string id
    string name
    string email
    string password
    string role
  }

  EXAM {
    string id
    string title
    string course
    string description
    string status
    string[] questions
  }

  SUBMISSION {
    string id
    string examId
    string studentId
    string[] answers
    number score
    string submittedAt
  }

  SETTINGS {
    string semester
    number passingGrade
    string duration
    boolean notificationsEnabled
  }
```

## Page Screenshots Checklist

After running the project with `npm run dev`, capture these pages for submission:

- Login/Register page.
- Student dashboard with published exams.
- Teacher dashboard with exam creation and submissions.
- Configuration page with logger output.

Suggested filenames:

- `screenshots/auth-login.png`
- `screenshots/student-dashboard.png`
- `screenshots/teacher-dashboard.png`
- `screenshots/configuration.png`

## Branching Suggestion

The work can be split into these Git branches:

- `feature/project-scaffold`
- `feature/services`
- `feature/client-pages`
- `feature/docs-diagrams`

Merge them back into `main` after each part is complete.
