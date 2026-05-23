import { useEffect, useMemo, useState } from 'react';
import { Bell, BookOpenCheck, ClipboardList, LogOut, Settings, UserPlus } from 'lucide-react';
import { AuthLoginRegister } from './components/AuthLoginRegister.jsx';
import { ConfigurationPanel } from './components/ConfigurationPanel.jsx';
import { NavigationMenu } from './components/NavigationMenu.jsx';
import { StudentDashboard } from './components/StudentDashboard.jsx';
import { TeacherDashboard } from './components/TeacherDashboard.jsx';
import { createConfigurationService } from './services/configurationService.js';
import { createMockingApiDbService } from './services/mockingApiDbService.js';
import { createNotifyService } from './services/notifyService.js';
import { createStorageService } from './services/storageService.js';
import { createLoggerService } from './services/loggerService.js';

const storageService = createStorageService('examflow');
const loggerService = createLoggerService();
const configurationService = createConfigurationService(storageService);
const apiService = createMockingApiDbService(storageService, loggerService);
const notifyService = createNotifyService();

const roleTabs = [
  { id: 'student', label: 'Student', icon: BookOpenCheck },
  { id: 'teacher', label: 'Teacher', icon: ClipboardList },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export function App() {
  const [currentUser, setCurrentUser] = useState(() => storageService.get('session', null));
  const [activePage, setActivePage] = useState(() => currentUser?.role || 'student');
  const [notification, setNotification] = useState(null);
  const [settings, setSettings] = useState(() => configurationService.getSettings());
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => notifyService.subscribe(setNotification), []);

  const appServices = useMemo(
    () => ({
      apiService,
      configurationService,
      loggerService,
      notifyService,
      storageService,
    }),
    [],
  );

  const handleAuthenticated = (user) => {
    storageService.set('session', user);
    loggerService.info('auth:session-started', { userId: user.id, role: user.role });
    setCurrentUser(user);
    setActivePage(user.role);
    notifyService.success(`Welcome, ${user.name}`);
  };

  const handleLogout = () => {
    loggerService.info('auth:session-ended', { userId: currentUser?.id });
    storageService.remove('session');
    setCurrentUser(null);
    setActivePage('student');
    notifyService.info('Logged out successfully');
  };

  const handleSettingsChange = (nextSettings) => {
    configurationService.saveSettings(nextSettings);
    setSettings(nextSettings);
    setRefreshKey((value) => value + 1);
    notifyService.success('Configuration saved');
  };

  if (!currentUser) {
    return (
      <main className="auth-layout">
        <section className="auth-hero" aria-label="ExamFlow overview">
          <div>
            <p className="eyebrow">Mock DB services project</p>
            <h1>ExamFlow</h1>
            <p>
              A compact exam-management client with authentication, teacher workflows,
              student workflows, shared services, and local persistence.
            </p>
          </div>
        </section>
        <AuthLoginRegister services={appServices} onAuthenticated={handleAuthenticated} />
      </main>
    );
  }

  const pages = roleTabs.filter((tab) => currentUser.role === 'teacher' || tab.id !== 'teacher');

  return (
    <div className="app-shell">
      <NavigationMenu
        pages={pages}
        activePage={activePage}
        onChange={setActivePage}
        brand="ExamFlow"
        user={currentUser}
      />

      <main className="workspace">
        <header className="topbar">
          <div>
            <p className="eyebrow">{settings.semester}</p>
            <h1>{activePage === 'settings' ? 'Configuration' : `${currentUser.role} workspace`}</h1>
          </div>
          <div className="topbar-actions">
            {notification && (
              <span className={`toast toast-${notification.type}`}>
                <Bell size={16} aria-hidden="true" />
                {notification.message}
              </span>
            )}
            <button className="icon-text-button" type="button" onClick={handleLogout}>
              <LogOut size={18} aria-hidden="true" />
              Logout
            </button>
          </div>
        </header>

        {activePage === 'student' && (
          <StudentDashboard
            key={`student-${refreshKey}`}
            user={currentUser}
            settings={settings}
            services={appServices}
          />
        )}
        {activePage === 'teacher' && currentUser.role === 'teacher' && (
          <TeacherDashboard
            key={`teacher-${refreshKey}`}
            user={currentUser}
            settings={settings}
            services={appServices}
          />
        )}
        {activePage === 'settings' && (
          <ConfigurationPanel settings={settings} onSave={handleSettingsChange} services={appServices} />
        )}
      </main>

      <button
        className="floating-register"
        type="button"
        title="Seed demo user"
        onClick={() => notifyService.info('Use register on the login screen to add users')}
      >
        <UserPlus size={19} aria-hidden="true" />
      </button>
    </div>
  );
}
