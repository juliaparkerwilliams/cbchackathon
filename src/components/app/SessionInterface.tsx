'use client';

import { useState, useEffect } from 'react';

interface SessionInterfaceProps {
  buddy: any;
  onEndSession: () => void;
}

export default function SessionInterface({ buddy, onEndSession }: SessionInterfaceProps) {
  const [time, setTime] = useState(25 * 60); // 25 minutes in seconds
  const [isRunning, setIsRunning] = useState(false);
  const [isBreak, setIsBreak] = useState(false);
  const [goal, setGoal] = useState('');
  const [showGoalInput, setShowGoalInput] = useState(true);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isRunning && time > 0) {
      interval = setInterval(() => {
        setTime((prevTime) => prevTime - 1);
      }, 1000);
    } else if (time === 0) {
      // Timer finished
      setIsRunning(false);
      if (!isBreak) {
        // Switch to break
        setIsBreak(true);
        setTime(5 * 60); // 5 minute break
      }
    }

    return () => clearInterval(interval);
  }, [isRunning, time, isBreak]);

  const minutes = Math.floor(time / 60);
  const seconds = time % 60;

  const handleStart = () => {
    if (showGoalInput && !goal) {
      alert('Please set a goal for this session!');
      return;
    }
    setShowGoalInput(false);
    setIsRunning(true);
  };

  const handlePause = () => {
    setIsRunning(false);
  };

  const handleReset = () => {
    setIsRunning(false);
    setTime(25 * 60);
    setIsBreak(false);
  };

  const progressPercentage = isBreak
    ? ((5 * 60 - time) / (5 * 60)) * 100
    : ((25 * 60 - time) / (25 * 60)) * 100;

  return (
    <div className="min-h-screen bg-hero-gradient noise-overlay">
      {/* Header */}
      <header className="glass border-b border-neutral-200 dark:border-neutral-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-accent-400 flex items-center justify-center text-2xl">
                {buddy.avatar}
              </div>
              <div>
                <div className="font-semibold text-neutral-900 dark:text-neutral-0">
                  Studying with {buddy.name}
                </div>
                <div className="text-sm text-neutral-600 dark:text-neutral-400">
                  {buddy.subject} • {buddy.university}
                </div>
              </div>
            </div>
            <button
              onClick={onEndSession}
              className="px-4 py-2 text-error hover:bg-error/10 rounded-lg transition-colors font-medium"
            >
              End Session
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Timer Panel */}
          <div className="glass rounded-3xl p-12 border border-neutral-200 dark:border-neutral-700">
            <div className="text-center">
              {/* Timer Status */}
              <div className="mb-6">
                <span className={`inline-block px-4 py-2 rounded-full text-sm font-semibold ${
                  isBreak
                    ? 'bg-accent-100 dark:bg-accent-900/30 text-accent-700 dark:text-accent-300'
                    : 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300'
                }`}>
                  {isBreak ? '☕ Break Time' : '📚 Focus Time'}
                </span>
              </div>

              {/* Timer Circle */}
              <div className="relative w-64 h-64 mx-auto mb-8">
                {/* Background Circle */}
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="128"
                    cy="128"
                    r="120"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="none"
                    className="text-neutral-200 dark:text-neutral-700"
                  />
                  {/* Progress Circle */}
                  <circle
                    cx="128"
                    cy="128"
                    r="120"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="none"
                    strokeDasharray={`${2 * Math.PI * 120}`}
                    strokeDashoffset={`${2 * Math.PI * 120 * (1 - progressPercentage / 100)}`}
                    className={isBreak ? 'text-accent-500' : 'text-primary-500'}
                    style={{ transition: 'stroke-dashoffset 1s linear' }}
                  />
                </svg>

                {/* Time Display */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div>
                    <div className="text-6xl font-bold text-neutral-900 dark:text-neutral-0 font-mono">
                      {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
                    </div>
                    {!isRunning && time > 0 && (
                      <div className="text-neutral-500 dark:text-neutral-400 mt-2">
                        {isBreak ? 'Take a break' : 'Ready to focus?'}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Controls */}
              <div className="flex items-center justify-center gap-4">
                {!isRunning ? (
                  <button
                    onClick={handleStart}
                    className="px-8 py-4 bg-primary-500 hover:bg-primary-600 text-white rounded-full font-semibold text-lg transition-all hover:scale-105 hover:shadow-lg hover:shadow-primary-500/30 flex items-center gap-2"
                  >
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Start
                  </button>
                ) : (
                  <button
                    onClick={handlePause}
                    className="px-8 py-4 bg-neutral-700 hover:bg-neutral-800 text-white rounded-full font-semibold text-lg transition-all hover:scale-105 flex items-center gap-2"
                  >
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Pause
                  </button>
                )}
                <button
                  onClick={handleReset}
                  className="px-6 py-4 glass border border-neutral-300 dark:border-neutral-600 rounded-full font-semibold transition-all hover:scale-105"
                >
                  Reset
                </button>
              </div>
            </div>
          </div>

          {/* Goals & Chat Panel */}
          <div className="space-y-6">
            {/* Session Goal */}
            <div className="glass rounded-2xl p-6 border border-neutral-200 dark:border-neutral-700">
              <h3 className="font-heading font-semibold text-xl text-neutral-900 dark:text-neutral-0 mb-4 flex items-center gap-2">
                <span>🎯</span> Your Goal
              </h3>
              {showGoalInput ? (
                <input
                  type="text"
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  placeholder="What will you accomplish today?"
                  className="w-full px-4 py-3 rounded-lg bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              ) : (
                <p className="text-neutral-700 dark:text-neutral-300">{goal}</p>
              )}
            </div>

            {/* Buddy's Status */}
            <div className="glass rounded-2xl p-6 border border-neutral-200 dark:border-neutral-700">
              <h3 className="font-heading font-semibold text-xl text-neutral-900 dark:text-neutral-0 mb-4">
                Buddy Status
              </h3>
              <div className="flex items-center gap-3 mb-4">
                <div className="relative">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500 to-accent-400 flex items-center justify-center text-2xl">
                    {buddy.avatar}
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-success rounded-full border-2 border-white dark:border-neutral-800" />
                </div>
                <div>
                  <div className="font-semibold text-neutral-900 dark:text-neutral-0">
                    {buddy.name}
                  </div>
                  <div className="text-sm text-success">In focus mode</div>
                </div>
              </div>
              <p className="text-neutral-600 dark:text-neutral-400 text-sm italic">
                "Studying for tomorrow's exam 📖"
              </p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="glass rounded-xl p-4 border border-neutral-200 dark:border-neutral-700 text-center">
                <div className="text-2xl font-bold text-primary-500 mb-1">3</div>
                <div className="text-sm text-neutral-600 dark:text-neutral-400">Sessions Today</div>
              </div>
              <div className="glass rounded-xl p-4 border border-neutral-200 dark:border-neutral-700 text-center">
                <div className="text-2xl font-bold text-accent-400 mb-1">2h 15m</div>
                <div className="text-sm text-neutral-600 dark:text-neutral-400">Total Focus</div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
