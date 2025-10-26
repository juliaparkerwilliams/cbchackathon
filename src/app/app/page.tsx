'use client';

import { useState } from 'react';
import Dashboard from '@/components/app/Dashboard';
import SessionInterface from '@/components/app/SessionInterface';
import MatchingFlow from '@/components/app/MatchingFlow';

export type AppView = 'dashboard' | 'matching' | 'session';

export default function AppPage() {
  const [currentView, setCurrentView] = useState<AppView>('dashboard');
  const [matchedBuddy, setMatchedBuddy] = useState<any>(null);

  const handleStartSession = () => {
    setCurrentView('matching');
  };

  const handleMatchFound = (buddy: any) => {
    setMatchedBuddy(buddy);
    setCurrentView('session');
  };

  const handleEndSession = () => {
    setMatchedBuddy(null);
    setCurrentView('dashboard');
  };

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900">
      {currentView === 'dashboard' && (
        <Dashboard onStartSession={handleStartSession} />
      )}
      {currentView === 'matching' && (
        <MatchingFlow onMatchFound={handleMatchFound} onCancel={() => setCurrentView('dashboard')} />
      )}
      {currentView === 'session' && matchedBuddy && (
        <SessionInterface buddy={matchedBuddy} onEndSession={handleEndSession} />
      )}
    </div>
  );
}
