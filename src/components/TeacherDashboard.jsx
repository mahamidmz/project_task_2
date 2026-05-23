import { useState } from 'react';
import { Eye, Plus, SendHorizonal } from 'lucide-react';

const emptyExam = {
  title: '',
  course: '',
  description: '',
  questionsText: 'Question 1?\nQuestion 2?',
};

export function TeacherDashboard({ settings, services }) {
  const [form, setForm] = useState(emptyExam);
  const [exams, setExams] = useState(() => services.apiService.getAllExams());
  const submissions = services.apiService.getAllSubmissions();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    services.apiService.createExam({
      title: form.title,
      course: form.course,
      description: form.description,
      questions: form.questionsText.split('\n').filter(Boolean),
    });
    setExams(services.apiService.getAllExams());
    setForm(emptyExam);
    services.notifyService.success('Exam created');
  };

  const publishExam = (examId) => {
    services.apiService.publishExam(examId);
    setExams(services.apiService.getAllExams());
    services.notifyService.info('Exam published');
  };

  return (
    <section className="content-grid two-columns">
      <form className="surface stacked-form" onSubmit={handleSubmit}>
        <p className="eyebrow">TeacherPages</p>
        <h2>Create exam</h2>
        <label>
          Title
          <input name="title" value={form.title} onChange={handleChange} required />
        </label>
        <label>
          Course
          <input name="course" value={form.course} onChange={handleChange} required />
        </label>
        <label>
          Description
          <textarea name="description" value={form.description} onChange={handleChange} rows="3" required />
        </label>
        <label>
          Questions
          <textarea name="questionsText" value={form.questionsText} onChange={handleChange} rows="5" required />
        </label>
        <button className="primary-button" type="submit">
          <Plus size={18} aria-hidden="true" />
          Create exam
        </button>
      </form>

      <section className="surface">
        <div className="section-heading compact">
          <div>
            <p className="eyebrow">Passing grade {settings.passingGrade}</p>
            <h2>Exam bank</h2>
          </div>
        </div>
        <div className="list-stack">
          {exams.map((exam) => (
            <article className="list-item" key={exam.id}>
              <div>
                <strong>{exam.title}</strong>
                <span>{exam.course} · {exam.questions.length} questions</span>
              </div>
              <button className="secondary-button" type="button" onClick={() => publishExam(exam.id)} disabled={exam.status === 'published'}>
                <SendHorizonal size={16} aria-hidden="true" />
                {exam.status === 'published' ? 'Published' : 'Publish'}
              </button>
            </article>
          ))}
        </div>

        <h2 className="subheading">Submissions</h2>
        <div className="list-stack">
          {submissions.map((submission) => (
            <article className="list-item" key={submission.id}>
              <div>
                <strong>{submission.studentName}</strong>
                <span>{submission.examTitle} · score {submission.score}</span>
              </div>
              <Eye size={17} aria-hidden="true" />
            </article>
          ))}
        </div>
      </section>
    </section>
  );
}
