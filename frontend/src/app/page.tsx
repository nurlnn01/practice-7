
import Button from "@/components/Button";
import Badge from "@/components/Badge";
import SectionTitle from "@/components/SectionTitle";
import FeatureCard from "@/components/FeatureCard";
import PricingCard from "@/components/PricingCard";
import TestimonialCard from "@/components/TestimonialCard";

const features = [
  {
    icon: "📅",
    title: "Smart Planning",
    description:
      "Organize your classes, homework and personal tasks in one simple calendar.",
  },
  {
    icon: "⏱️",
    title: "Time Management",
    description:
      "Use focused study sessions to stay productive and avoid distractions.",
  },
  {
    icon: "📊",
    title: "Progress Tracking",
    description:
      "See your progress, complete goals and understand how you spend your time.",
  },
  {
    icon: "🎯",
    title: "Study Goals",
    description:
      "Set realistic academic goals and follow a clear plan to achieve them.",
  },
  {
    icon: "📝",
    title: "Easy Notes",
    description:
      "Keep important ideas, lecture notes and reminders in one organized place.",
  },
  {
    icon: "🔔",
    title: "Smart Reminders",
    description:
      "Never forget an assignment, exam or important deadline again.",
  },
];

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Everything you need to get started.",
    features: [
      "Basic task management",
      "Weekly study planner",
      "3 active goals",
      "Basic reminders",
    ],
  },
  {
    name: "Student Pro",
    price: "$5",
    period: "month",
    description: "For students who want to do more.",
    features: [
      "Unlimited tasks and goals",
      "Advanced study calendar",
      "Progress statistics",
      "Smart reminders",
      "Priority support",
    ],
    highlighted: true,
  },
  {
    name: "Team",
    price: "$12",
    period: "month",
    description: "For study groups and teams.",
    features: [
      "Everything in Student Pro",
      "Shared study spaces",
      "Group task management",
      "Team progress reports",
    ],
  },
];

const testimonials = [
  {
    quote:
      "StudyFlow helped me organize my university life. I feel less stressed and more confident before exams.",
    author: "Emma Wilson",
    role: "University student",
  },
  {
    quote:
      "I used to forget deadlines all the time. Now everything is in one place and my grades have improved.",
    author: "Daniel Smith",
    role: "Computer Science student",
  },
  {
    quote:
      "The planner is simple, beautiful and easy to use. It helps me balance studying and free time.",
    author: "Sophia Brown",
    role: "Biology student",
  },
];

const faqs = [
  {
    question: "What is StudyFlow?",
    answer:
      "StudyFlow is a study planning platform that helps students organize assignments, manage time and track academic progress.",
  },
  {
    question: "Is StudyFlow free?",
    answer:
      "Yes. You can start with the Free plan. Paid plans offer additional tools and more advanced features.",
  },
  {
    question: "Can I use StudyFlow on my phone?",
    answer:
      "Yes. The website is responsive and works on desktop computers, tablets and mobile phones.",
  },
  {
    question: "Can I cancel my subscription?",
    answer:
      "Yes. You can cancel a paid subscription at any time. Your plan remains active until the end of the billing period.",
  },
];

export default function Home() {
  return (
    <main className="overflow-hidden">
      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#" className="text-2xl font-extrabold tracking-tight text-emerald-700">
            StudyFlow<span className="text-emerald-400">.</span>
          </a>

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex"
          >
            <a href="#features" className="transition hover:text-emerald-700">
              Features
            </a>
            <a href="#pricing" className="transition hover:text-emerald-700">
              Pricing
            </a>
            <a href="#testimonials" className="transition hover:text-emerald-700">
              Reviews
            </a>
            <a href="#faq" className="transition hover:text-emerald-700">
              FAQ
            </a>
          </nav>

          <div className="hidden sm:block">
            <Button href="#contact">Get Started</Button>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative bg-[#eaf7f0] px-6 py-24 sm:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <div>
            <Badge>Your personal study companion</Badge>

            <h1 className="mt-6 max-w-2xl text-5xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-6xl">
              Study smarter.
              <span className="block text-emerald-600">
                Achieve more.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              Take control of your academic life. Plan your tasks, manage your
              time and reach your study goals with StudyFlow.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Button href="#pricing">Start for Free →</Button>
              <Button href="#features" variant="secondary">
                Explore Features
              </Button>
            </div>

            <div className="mt-10 flex flex-wrap gap-8 text-sm text-slate-600">
              <p>✓ Easy to use</p>
              <p>✓ Student friendly</p>
              <p>✓ Works on mobile</p>
            </div>
          </div>

          <div className="rounded-3xl border border-emerald-100 bg-white p-6 shadow-2xl shadow-emerald-900/10 sm:p-9">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Your dashboard
                </p>
                <h2 className="mt-1 text-2xl font-bold text-slate-900">
                  Good morning! 👋
                </h2>
              </div>
              <div className="rounded-2xl bg-emerald-100 p-3 text-2xl">
                📚
              </div>
            </div>

            <div className="mt-8 rounded-2xl bg-emerald-50 p-5">
              <div className="flex justify-between">
                <span className="font-semibold text-slate-800">
                  Weekly progress
                </span>
                <span className="font-bold text-emerald-700">75%</span>
              </div>
              <div className="mt-4 h-3 overflow-hidden rounded-full bg-emerald-100">
                <div className="h-full w-3/4 rounded-full bg-emerald-600" />
              </div>
              <p className="mt-3 text-sm text-slate-500">
                Great work! Keep going.
              </p>
            </div>

            <div className="mt-6">
              <h3 className="font-bold text-slate-900">Today&apos;s tasks</h3>

              <div className="mt-4 space-y-3">
                <div className="flex items-center gap-3 rounded-xl border border-slate-100 p-4">
                  <span className="text-xl">✅</span>
                  <div>
                    <p className="font-medium text-slate-800">
                      Read biology chapter
                    </p>
                    <p className="text-sm text-slate-500">09:00 AM</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-slate-100 p-4">
                  <span className="text-xl">📝</span>
                  <div>
                    <p className="font-medium text-slate-800">
                      Complete mathematics homework
                    </p>
                    <p className="text-sm text-slate-500">12:30 PM</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-slate-100 p-4">
                  <span className="text-xl">📖</span>
                  <div>
                    <p className="font-medium text-slate-800">
                      Prepare for English exam
                    </p>
                    <p className="text-sm text-slate-500">04:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATISTICS */}
      <section className="bg-emerald-700 px-6 py-10 text-white">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 text-center md:grid-cols-4">
          <div>
            <p className="text-3xl font-extrabold sm:text-4xl">10k+</p>
            <p className="mt-2 text-sm text-emerald-100">Active students</p>
          </div>
          <div>
            <p className="text-3xl font-extrabold sm:text-4xl">95%</p>
            <p className="mt-2 text-sm text-emerald-100">Feel more organized</p>
          </div>
          <div>
            <p className="text-3xl font-extrabold sm:text-4xl">24/7</p>
            <p className="mt-2 text-sm text-emerald-100">Access to your plan</p>
          </div>
          <div>
            <p className="text-3xl font-extrabold sm:text-4xl">4.9/5</p>
            <p className="mt-2 text-sm text-emerald-100">Student rating</p>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="px-6 py-24 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            eyebrow="Everything in one place"
            title="Tools for better learning"
            description="StudyFlow gives you simple tools to plan your day, stay focused and make real progress."
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <FeatureCard key={feature.title} {...feature} />
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="bg-[#f0f6f2] px-6 py-24 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            eyebrow="Simple pricing"
            title="Choose your study plan"
            description="Start for free and upgrade whenever you need more tools."
          />

          <div className="mt-14 grid items-stretch gap-7 md:grid-cols-3">
            {plans.map((plan) => (
              <PricingCard key={plan.name} {...plan} />
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" className="px-6 py-24 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            eyebrow="Student stories"
            title="Loved by students"
            description="See how StudyFlow helps students feel more organized and confident."
          />

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <TestimonialCard
                key={testimonial.author}
                {...testimonial}
              />
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-[#f0f6f2] px-6 py-24 sm:py-28">
        <div className="mx-auto max-w-3xl">
          <SectionTitle
            eyebrow="Need help?"
            title="Frequently asked questions"
            description="Find answers to common questions about StudyFlow."
          />

          <div className="mt-12 space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-600">
                  {faq.question}
                  <span className="text-xl text-emerald-600 transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>

                <p className="mt-4 leading-7 text-slate-600">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="bg-[#123d30] px-6 py-24 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <Badge>Start your journey today</Badge>

          <h2 className="mt-6 text-4xl font-extrabold leading-tight sm:text-5xl">
            Your goals are closer than you think.
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-emerald-100">
            Build better study habits, stay organized and make every study
            session count.
          </p>

          <div className="mt-9">
            <a
              href="mailto:hello@studyflow.example"
              className="inline-flex rounded-xl bg-white px-8 py-4 font-bold text-emerald-800 transition hover:bg-emerald-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Get Started for Free →
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#0b2c23] px-6 py-10 text-emerald-100">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <a href="#" className="text-2xl font-extrabold text-white">
              StudyFlow.
            </a>
            <p className="mt-2 text-sm text-emerald-200">
              Plan better. Learn better. Live better.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-6 text-sm">
            <a href="#features" className="transition hover:text-white">
              Features
            </a>
            <a href="#pricing" className="transition hover:text-white">
              Pricing
            </a>
            <a href="#faq" className="transition hover:text-white">
              FAQ
            </a>
          </nav>
        </div>

        <div className="mx-auto mt-8 max-w-7xl border-t border-emerald-900 pt-6 text-sm text-emerald-300">
          © 2026 StudyFlow. All rights reserved.
        </div>
      </footer>
    </main>
  );
}

