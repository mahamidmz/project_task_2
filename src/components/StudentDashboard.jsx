import { CheckCircle2, Clock3, FileText, Send } from 'lucide-react';

export function StudentDashboard({ user, settings, services }) {
  const exams = services.apiService.getPublishedExams();
  const submissions = services.apiService.getSubmissionsByStudent(user.id);

  const submitExam = (examId) => {
    services.apiService.submitExam({
      examId,
      studentId: user.id,
      answers: ['A', 'C', 'B'],
    });
    services.notifyService.success('Exam submitted');
  };

  return (
    <section className="content-grid">
      <div className="section-heading">
        <div>
          <p className="eyebrow">StudentsPages</p>
          <h2>Available exams</h2>
        </div>
        <span className="metric-pill">
          <Clock3 size={16} aria-hidden="true" />
          {settings.duration}
        </span>
      </div>

      <div className="card-grid">
        {exams.map((exam) => {
          const submitted = submissions.some((submission) => submission.examId === exam.id);
          return (
            <article className="exam-card" key={exam.id}>
              <div className="exam-card-header">
                <FileText size={22} aria-hidden="true" />
                <span>{exam.course}</span>
              </div>
              <h3>{exam.title}</h3>
              <p>{exam.description}</p>
              <div className="card-footer">
                <span>{exam.questions.length} questions</span>
                <button className="secondary-button" type="button" onClick={() => submitExam(exam.id)} disabled={submitted}>
                  {submitted ? <CheckCircle2 size={17} aria-hidden="true" /> : <Send size={17} aria-hidden="true" />}
                  {submitted ? 'Submitted' : 'Submit'}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
