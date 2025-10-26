'use client';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-hero-gradient noise-overlay pt-20">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="text-center max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 dark:bg-primary-900/20 border border-primary-200 dark:border-primary-800 mb-8 animate-float">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500"></span>
            </span>
            <span className="text-sm font-medium text-primary-700 dark:text-primary-300">
              Join 10,000+ students studying smarter
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-heading font-bold text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-neutral-900 dark:text-neutral-0 mb-6">
            Find your flow—
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 via-primary-600 to-accent-400">
              with a buddy
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl md:text-2xl text-neutral-600 dark:text-neutral-300 max-w-3xl mx-auto mb-12 leading-relaxed">
            StudySpark pairs students in compatible focus sessions with timers, shared goals, and gentle accountability.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <a
              href="/app"
              className="group w-full sm:w-auto px-8 py-4 bg-primary-500 hover:bg-primary-600 text-white rounded-full font-semibold text-lg transition-all hover:shadow-xl hover:shadow-primary-500/30 hover:scale-105 flex items-center justify-center gap-2"
            >
              Start Studying Free
              <svg
                className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
            <a
              href="#how-it-works"
              className="w-full sm:w-auto px-8 py-4 glass border border-neutral-300 dark:border-neutral-600 text-neutral-900 dark:text-neutral-0 rounded-full font-semibold text-lg transition-all hover:shadow-lg hover:scale-105"
            >
              See How It Works
            </a>
          </div>

          {/* Social Proof */}
          <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-neutral-500 dark:text-neutral-400">
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-400 to-accent-400 border-2 border-white dark:border-neutral-900"
                  />
                ))}
              </div>
              <span>10,000+ active students</span>
            </div>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <svg
                  key={i}
                  className="w-5 h-5 text-warm-400 fill-current"
                  viewBox="0 0 20 20"
                >
                  <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                </svg>
              ))}
              <span className="ml-2">4.9/5 rating</span>
            </div>
          </div>
        </div>

        {/* Hero Visual - Abstract Illustration */}
        <div className="relative mt-20 max-w-5xl mx-auto">
          <div className="relative aspect-video rounded-2xl overflow-hidden glass shadow-2xl border border-neutral-200 dark:border-neutral-700">
            {/* Mockup Preview */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-neutral-0 to-accent-50 dark:from-neutral-800 dark:via-neutral-900 dark:to-neutral-800">
              {/* Simple mockup illustration */}
              <div className="absolute inset-8 grid grid-cols-2 gap-4">
                {/* Left Panel - Timer */}
                <div className="glass rounded-xl p-6 flex flex-col items-center justify-center border border-neutral-200 dark:border-neutral-700">
                  <div className="w-32 h-32 rounded-full border-4 border-primary-500 flex items-center justify-center mb-4 animate-glow">
                    <span className="text-4xl font-bold text-primary-500">25:00</span>
                  </div>
                  <div className="h-3 w-3/4 bg-neutral-200 dark:bg-neutral-700 rounded-full" />
                </div>

                {/* Right Panel - Buddy */}
                <div className="glass rounded-xl p-6 flex flex-col items-center justify-center border border-neutral-200 dark:border-neutral-700">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-accent-400 to-primary-500 mb-4 animate-float" />
                  <div className="space-y-2 w-full">
                    <div className="h-3 w-2/3 bg-neutral-200 dark:bg-neutral-700 rounded-full mx-auto" />
                    <div className="h-3 w-1/2 bg-neutral-200 dark:bg-neutral-700 rounded-full mx-auto" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Floating Elements */}
          <div className="absolute -top-8 -left-8 w-16 h-16 bg-accent-400 rounded-full blur-2xl opacity-50 animate-float" />
          <div className="absolute -bottom-8 -right-8 w-24 h-24 bg-primary-500 rounded-full blur-2xl opacity-50 animate-float" style={{ animationDelay: '1s' }} />
        </div>
      </div>

      {/* Decorative Background Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '2s' }} />
    </section>
  );
}
