'use client';

import { LogoWithText } from '../Logo';

interface DashboardProps {
  onStartSession: () => void;
}

export default function Dashboard({ onStartSession }: DashboardProps) {
  // Mock user data
  const userData = {
    name: 'Alex',
    streak: 7,
    totalHours: 42,
    sessionsThisWeek: 12,
    level: 5,
  };

  const recentSessions = [
    { date: '2025-10-25', duration: '50 min', subject: 'Calculus II', buddy: 'Sarah M.' },
    { date: '2025-10-24', duration: '45 min', subject: 'Physics', buddy: 'Marcus J.' },
    { date: '2025-10-23', duration: '60 min', subject: 'Chemistry', buddy: 'Lily Z.' },
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white dark:bg-neutral-800 border-b border-neutral-200 dark:border-neutral-700 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <LogoWithText size="md" />
            <div className="flex items-center gap-4">
              <button className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded-lg transition-colors">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </button>
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-accent-400 flex items-center justify-center text-white font-bold">
                {userData.name[0]}
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="font-heading font-bold text-3xl md:text-4xl text-neutral-900 dark:text-neutral-0 mb-2">
            Welcome back, {userData.name}!
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400">
            Ready to find your flow?
          </p>
        </div>

        {/* Quick Action */}
        <div className="mb-8">
          <button
            onClick={onStartSession}
            className="w-full glass rounded-2xl p-8 border-2 border-primary-500 hover:border-primary-600 transition-all hover:shadow-xl hover:shadow-primary-500/20 group"
          >
            <div className="flex items-center justify-between">
              <div className="text-left">
                <h2 className="font-heading font-bold text-2xl text-neutral-900 dark:text-neutral-0 mb-2">
                  Start a Study Session
                </h2>
                <p className="text-neutral-600 dark:text-neutral-400">
                  Get matched with a study buddy in seconds
                </p>
              </div>
              <div className="w-16 h-16 rounded-full bg-primary-500 flex items-center justify-center group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
            </div>
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="glass rounded-xl p-6 border border-neutral-200 dark:border-neutral-700">
            <div className="flex items-center gap-3 mb-2">
              <div className="text-2xl">🔥</div>
              <div className="text-3xl font-bold text-primary-500">{userData.streak}</div>
            </div>
            <div className="text-sm text-neutral-600 dark:text-neutral-400">Day Streak</div>
          </div>

          <div className="glass rounded-xl p-6 border border-neutral-200 dark:border-neutral-700">
            <div className="flex items-center gap-3 mb-2">
              <div className="text-2xl">⏱️</div>
              <div className="text-3xl font-bold text-accent-400">{userData.totalHours}h</div>
            </div>
            <div className="text-sm text-neutral-600 dark:text-neutral-400">Total Hours</div>
          </div>

          <div className="glass rounded-xl p-6 border border-neutral-200 dark:border-neutral-700">
            <div className="flex items-center gap-3 mb-2">
              <div className="text-2xl">📚</div>
              <div className="text-3xl font-bold text-success">{userData.sessionsThisWeek}</div>
            </div>
            <div className="text-sm text-neutral-600 dark:text-neutral-400">This Week</div>
          </div>

          <div className="glass rounded-xl p-6 border border-neutral-200 dark:border-neutral-700">
            <div className="flex items-center gap-3 mb-2">
              <div className="text-2xl">⭐</div>
              <div className="text-3xl font-bold text-warm-400">Lv {userData.level}</div>
            </div>
            <div className="text-sm text-neutral-600 dark:text-neutral-400">Your Level</div>
          </div>
        </div>

        {/* Recent Sessions */}
        <div className="glass rounded-2xl p-8 border border-neutral-200 dark:border-neutral-700">
          <h2 className="font-heading font-bold text-2xl text-neutral-900 dark:text-neutral-0 mb-6">
            Recent Sessions
          </h2>
          <div className="space-y-4">
            {recentSessions.map((session, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 rounded-xl bg-neutral-50 dark:bg-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-400 to-accent-400 flex items-center justify-center text-white font-bold">
                    {session.buddy[0]}
                  </div>
                  <div>
                    <div className="font-semibold text-neutral-900 dark:text-neutral-0">
                      {session.subject}
                    </div>
                    <div className="text-sm text-neutral-600 dark:text-neutral-400">
                      with {session.buddy}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-medium text-neutral-900 dark:text-neutral-0">
                    {session.duration}
                  </div>
                  <div className="text-sm text-neutral-600 dark:text-neutral-400">
                    {session.date}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
