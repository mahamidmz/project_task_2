const seedDb = {
  users: [
    {
      id: 'u-teacher',
      name: 'Dr. Dana Teacher',
      email: 'teacher@example.com',
      password: '123456',
      role: 'teacher',
    },
    {
      id: 'u-student',
      name: 'Noam Student',
      email: 'student@example.com',
      password: '123456',
      role: 'student',
    },
  ],
  exams: [
    {
      id: 'exam-react',
      title: 'React Fundamentals',
      course: 'Fullstack Web',
      description: 'Components, state, props, and service usage.',
      questions: ['What is a component?', 'When should state be lifted?', 'Why use services?'],
      status: 'published',
    },
    {
      id: 'exam-api',
      title: 'Mock API and Persistence',
      course: 'Client Architecture',
      description: 'Practice client-side service boundaries and local storage.',
      questions: ['What does a mock DB service replace?', 'Why isolate storage code?'],
      status: 'draft',
    },
  ],
  submissions: [
    {
      id: 'sub-1',
      examId: 'exam-react',
      studentId: 'u-student',
      answers: ['Component', 'Shared owner', 'Separation'],
      score: 92,
      submittedAt: '2026-05-20T10:00:00.000Z',
    },
  ],
};

function publicUser(user) {
  const { password, ...safeUser } = user;
  return safeUser;
}

function enrichSubmission(db, submission) {
  const student = db.users.find((user) => user.id === submission.studentId);
  const exam = db.exams.find((item) => item.id === submission.examId);

  return {
    ...submission,
    studentName: student?.name || 'Unknown student',
    examTitle: exam?.title || 'Unknown exam',
  };
}

export function createMockingApiDbService(storageService, loggerService) {
  const readDb = () => storageService.get('mockDb', seedDb);
  const writeDb = (db) => storageService.set('mockDb', db);

  if (!storageService.get('mockDb')) {
    writeDb(seedDb);
  }

  return {
    login(email, password) {
      const db = readDb();
      const user = db.users.find((item) => item.email === email && item.password === password);

      if (!user) {
        loggerService.warn('auth:login-failed', { email });
        throw new Error('Email or password is incorrect');
      }

      loggerService.info('auth:login-success', { userId: user.id });
      return publicUser(user);
    },
    register(userInput) {
      const db = readDb();
      const exists = db.users.some((user) => user.email === userInput.email);

      if (exists) {
        throw new Error('A user with this email already exists');
      }

      const user = {
        id: crypto.randomUUID(),
        ...userInput,
      };

      writeDb({ ...db, users: [...db.users, user] });
      loggerService.info('auth:registered', { userId: user.id, role: user.role });
      return publicUser(user);
    },
    getAllExams() {
      return readDb().exams;
    },
    getPublishedExams() {
      return readDb().exams.filter((exam) => exam.status === 'published');
    },
    createExam(examInput) {
      const db = readDb();
      const exam = {
        id: crypto.randomUUID(),
        ...examInput,
        status: 'draft',
      };

      writeDb({ ...db, exams: [exam, ...db.exams] });
      loggerService.info('exam:created', { examId: exam.id });
      return exam;
    },
    publishExam(examId) {
      const db = readDb();
      const exams = db.exams.map((exam) => (exam.id === examId ? { ...exam, status: 'published' } : exam));
      writeDb({ ...db, exams });
      loggerService.info('exam:published', { examId });
    },
    submitExam(submissionInput) {
      const db = readDb();
      const exam = db.exams.find((item) => item.id === submissionInput.examId);
      const submission = {
        id: crypto.randomUUID(),
        ...submissionInput,
        score: Math.floor(70 + Math.random() * 30),
        submittedAt: new Date().toISOString(),
      };

      writeDb({ ...db, submissions: [submission, ...db.submissions] });
      loggerService.info('exam:submitted', { examId: exam?.id, studentId: submissionInput.studentId });
      return submission;
    },
    getSubmissionsByStudent(studentId) {
      const db = readDb();
      return db.submissions
        .filter((submission) => submission.studentId === studentId)
        .map((submission) => enrichSubmission(db, submission));
    },
    getAllSubmissions() {
      const db = readDb();
      return db.submissions.map((submission) => enrichSubmission(db, submission));
    },
  };
}
