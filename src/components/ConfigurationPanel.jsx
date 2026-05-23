import { useState } from 'react';
import { Save, SlidersHorizontal } from 'lucide-react';

export function ConfigurationPanel({ settings, onSave, services }) {
  const [form, setForm] = useState(settings);
  const logs = services.loggerService.list();

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setForm((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }));
  };

  return (
    <section className="content-grid two-columns">
      <form className="surface stacked-form" onSubmit={(event) => {
        event.preventDefault();
        onSave(form);
      }}>
        <div className="panel-title">
          <SlidersHorizontal size={24} aria-hidden="true" />
          <h2>Configuration Service</h2>
        </div>

        <label>
          Semester
          <input name="semester" value={form.semester} onChange={handleChange} />
        </label>
        <label>
          Passing grade
          <input name="passingGrade" type="number" min="0" max="100" value={form.passingGrade} onChange={handleChange} />
        </label>
        <label>
          Exam duration
          <select name="duration" value={form.duration} onChange={handleChange}>
            <option value="45 minutes">45 minutes</option>
            <option value="60 minutes">60 minutes</option>
            <option value="90 minutes">90 minutes</option>
          </select>
        </label>
        <label className="inline-checkbox">
          <input name="notificationsEnabled" type="checkbox" checked={form.notificationsEnabled} onChange={handleChange} />
          Enable notifications
        </label>

        <button className="primary-button" type="submit">
          <Save size={18} aria-hidden="true" />
          Save configuration
        </button>
      </form>

      <section className="surface">
        <h2>Logger Service</h2>
        <div className="log-list">
          {logs.map((log) => (
            <article key={log.id}>
              <strong>{log.level}</strong>
              <span>{log.event}</span>
              <small>{new Date(log.createdAt).toLocaleString()}</small>
            </article>
          ))}
        </div>
      </section>
    </section>
  );
}
