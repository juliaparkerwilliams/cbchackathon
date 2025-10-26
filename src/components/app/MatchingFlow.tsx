'use client';

import { useState, useEffect } from 'react';

interface MatchingFlowProps {
  onMatchFound: (buddy: any) => void;
  onCancel: () => void;
}

export default function MatchingFlow({ onMatchFound, onCancel }: MatchingFlowProps) {
  const [stage, setStage] = useState<'searching' | 'found'>('searching');
  const [matchedBuddy, setMatchedBuddy] = useState<any>(null);

  // Mock buddies pool
  const mockBuddies = [
    { name: 'Sarah Chen', avatar: '👩‍💻', subject: 'Computer Science', university: 'MIT', level: 6 },
    { name: 'Marcus Johnson', avatar: '👨‍⚕️', subject: 'Pre-Med', university: 'Stanford', level: 5 },
    { name: 'Aisha Patel', avatar: '👩‍💼', subject: 'Business', university: 'NYU', level: 4 },
    { name: 'Jake Morrison', avatar: '👨‍🔧', subject: 'Engineering', university: 'Georgia Tech', level: 7 },
    { name: 'Lily Zhang', avatar: '👩‍🎓', subject: 'Psychology', university: 'UCLA', level: 5 },
  ];

  useEffect(() => {
    // Simulate matching process
    const timer = setTimeout(() => {
      const randomBuddy = mockBuddies[Math.floor(Math.random() * mockBuddies.length)];
      setMatchedBuddy(randomBuddy);
      setStage('found');
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleAccept = () => {
    if (matchedBuddy) {
      onMatchFound(matchedBuddy);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-hero-gradient noise-overlay">
      <div className="max-w-md w-full">
        {stage === 'searching' && (
          <div className="glass rounded-3xl p-12 border border-neutral-200 dark:border-neutral-700 text-center">
            {/* Animated Loader */}
            <div className="mb-8 flex justify-center">
              <div className="relative w-32 h-32">
                <div className="absolute inset-0 rounded-full border-4 border-primary-200 dark:border-primary-800" />
                <div className="absolute inset-0 rounded-full border-4 border-primary-500 border-t-transparent animate-spin" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg className="w-12 h-12 text-primary-500 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
              </div>
            </div>

            <h2 className="font-heading font-bold text-3xl text-neutral-900 dark:text-neutral-0 mb-4">
              Finding your perfect match...
            </h2>
            <p className="text-neutral-600 dark:text-neutral-400 mb-8">
              We're pairing you with a compatible study buddy based on your preferences.
            </p>

            {/* Searching indicators */}
            <div className="space-y-3 mb-8">
              <div className="flex items-center gap-3 text-neutral-700 dark:text-neutral-300">
                <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
                <span>Analyzing study goals...</span>
              </div>
              <div className="flex items-center gap-3 text-neutral-700 dark:text-neutral-300">
                <div className="w-2 h-2 rounded-full bg-success animate-pulse" style={{ animationDelay: '0.5s' }} />
                <span>Checking availability...</span>
              </div>
              <div className="flex items-center gap-3 text-neutral-700 dark:text-neutral-300">
                <div className="w-2 h-2 rounded-full bg-success animate-pulse" style={{ animationDelay: '1s' }} />
                <span>Finding best match...</span>
              </div>
            </div>

            <button
              onClick={onCancel}
              className="px-6 py-3 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-0 transition-colors"
            >
              Cancel
            </button>
          </div>
        )}

        {stage === 'found' && matchedBuddy && (
          <div className="glass rounded-3xl p-12 border border-neutral-200 dark:border-neutral-700 text-center animate-scale-in">
            {/* Success Icon */}
            <div className="mb-6 flex justify-center">
              <div className="w-24 h-24 rounded-full bg-success/20 flex items-center justify-center animate-bounce">
                <svg className="w-12 h-12 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>

            <h2 className="font-heading font-bold text-3xl text-neutral-900 dark:text-neutral-0 mb-2">
              Match Found!
            </h2>
            <p className="text-neutral-600 dark:text-neutral-400 mb-8">
              We found your perfect study buddy
            </p>

            {/* Buddy Card */}
            <div className="bg-gradient-to-br from-primary-50 to-accent-50 dark:from-primary-900/20 dark:to-accent-900/20 rounded-2xl p-8 mb-8">
              <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-primary-500 to-accent-400 flex items-center justify-center text-5xl mb-4">
                {matchedBuddy.avatar}
              </div>
              <h3 className="font-heading font-bold text-2xl text-neutral-900 dark:text-neutral-0 mb-2">
                {matchedBuddy.name}
              </h3>
              <p className="text-neutral-600 dark:text-neutral-400 mb-1">
                {matchedBuddy.subject}
              </p>
              <p className="text-sm text-neutral-500 dark:text-neutral-500 mb-4">
                {matchedBuddy.university}
              </p>
              <div className="flex items-center justify-center gap-2 text-warm-400">
                <span className="text-lg">⭐</span>
                <span className="font-semibold">Level {matchedBuddy.level}</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4">
              <button
                onClick={onCancel}
                className="flex-1 px-6 py-4 glass border border-neutral-300 dark:border-neutral-600 rounded-full font-semibold transition-all hover:scale-105"
              >
                Find Another
              </button>
              <button
                onClick={handleAccept}
                className="flex-1 px-6 py-4 bg-primary-500 hover:bg-primary-600 text-white rounded-full font-semibold transition-all hover:scale-105 hover:shadow-lg hover:shadow-primary-500/30"
              >
                Start Session
              </button>
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes scale-in {
          from {
            transform: scale(0.9);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }
        .animate-scale-in {
          animation: scale-in 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}
