export default function Testimonials() {
  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'Computer Science Major',
      university: 'MIT',
      avatar: '👩‍💻',
      rating: 5,
      quote: 'StudySpark completely changed how I approach studying. Having a buddy keeps me accountable, and I\'ve increased my focus time by 3x!',
    },
    {
      name: 'Marcus Johnson',
      role: 'Pre-Med Student',
      university: 'Stanford',
      avatar: '👨‍⚕️',
      rating: 5,
      quote: 'The smart matching is incredible. I was paired with someone in the same organic chemistry class, and we\'ve been crushing our study goals together.',
    },
    {
      name: 'Aisha Patel',
      role: 'Business Analytics',
      university: 'NYU',
      avatar: '👩‍💼',
      rating: 5,
      quote: 'I used to procrastinate for hours. Now I just open StudySpark, get matched in seconds, and suddenly I\'m in deep focus mode. It\'s magic.',
    },
    {
      name: 'Jake Morrison',
      role: 'Engineering Student',
      university: 'Georgia Tech',
      avatar: '👨‍🔧',
      rating: 5,
      quote: 'The progress tracking keeps me motivated. Seeing my study streaks grow is addictive in the best way possible!',
    },
    {
      name: 'Lily Zhang',
      role: 'Psychology Major',
      university: 'UCLA',
      avatar: '👩‍🎓',
      rating: 5,
      quote: 'As someone with ADHD, the gentle accountability from my study buddies is exactly what I needed. No judgment, just support.',
    },
    {
      name: 'David Kim',
      role: 'Data Science',
      university: 'UC Berkeley',
      avatar: '👨‍💻',
      rating: 5,
      quote: 'My GPA went from 3.2 to 3.8 in one semester. StudySpark helped me develop consistent study habits that actually stick.',
    },
  ];

  return (
    <section id="testimonials" className="py-24 md:py-32 bg-neutral-50 dark:bg-neutral-800 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-success/10 dark:bg-success/20 text-success dark:text-success text-sm font-semibold mb-4">
            Testimonials
          </span>
          <h2 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl text-neutral-900 dark:text-neutral-0 mb-6">
            Loved by students
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-accent-400">
              around the world
            </span>
          </h2>
          <p className="text-lg md:text-xl text-neutral-600 dark:text-neutral-300">
            See what students are saying about their StudySpark experience.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="glass rounded-2xl p-8 border border-neutral-200 dark:border-neutral-700 hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-warm-400 fill-current"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed mb-6 italic">
                "{testimonial.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-400 to-accent-400 flex items-center justify-center text-2xl">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="font-semibold text-neutral-900 dark:text-neutral-0">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-neutral-600 dark:text-neutral-400">
                    {testimonial.role}
                  </div>
                  <div className="text-xs text-neutral-500 dark:text-neutral-500">
                    {testimonial.university}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Bar */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 glass rounded-2xl p-8 border border-neutral-200 dark:border-neutral-700">
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-primary-500 mb-2">10K+</div>
            <div className="text-neutral-600 dark:text-neutral-400">Active Students</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-accent-400 mb-2">500K+</div>
            <div className="text-neutral-600 dark:text-neutral-400">Study Sessions</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-success mb-2">4.9/5</div>
            <div className="text-neutral-600 dark:text-neutral-400">Average Rating</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-warm-400 mb-2">95%</div>
            <div className="text-neutral-600 dark:text-neutral-400">Would Recommend</div>
          </div>
        </div>
      </div>
    </section>
  );
}
