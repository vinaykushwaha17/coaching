import Link from 'next/link';
import {
  Trophy, Users, Clock, Star, BookOpen, CheckCircle,
  ArrowRight, ChevronDown, MessageCircle
} from 'lucide-react';
import AdmissionForm from '@/components/AdmissionForm';

/* ── Stats ─────────────────────────────────────────────── */
const stats = [
  { icon: Users, value: '500+', label: 'Students Trained' },
  { icon: Trophy, value: '95%', label: 'Success Rate' },
  { icon: Clock, value: '10+', label: 'Years Experience' },
  { icon: Star, value: '4.9★', label: 'Google Rating' },
];

/* ── Courses (preview) ──────────────────────────────────── */
const courses = [
  {
    icon: '📚',
    title: 'Class 8–10 Foundation',
    desc: 'Strong conceptual base in Maths & Science with CBSE/ICSE alignment.',
    badge: 'Most Popular',
    badgeColor: 'bg-green-100 text-green-700',
  },
  {
    icon: '🔬',
    title: 'Class 11–12 Science',
    desc: 'Physics, Chemistry & Biology — board excellence & entrance readiness.',
    badge: '',
    badgeColor: '',
  },
  {
    icon: '🚀',
    title: 'IIT-JEE Preparation',
    desc: 'Intensive problem-solving sessions for JEE Main & Advanced.',
    badge: 'High Demand',
    badgeColor: 'bg-orange-100 text-orange-700',
  },
  {
    icon: '🩺',
    title: 'NEET Preparation',
    desc: 'Biology-focused coaching with full NEET syllabus coverage.',
    badge: 'Limited Seats',
    badgeColor: 'bg-red-100 text-red-700',
  },
];

/* ── Testimonials ───────────────────────────────────────── */
const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'IIT-JEE 2024 — AIR 412',
    quote:
      'ABC Coaching transformed the way I approach problem-solving. The faculty is incredibly dedicated. I couldn\'t have cracked JEE Advanced without them!',
    rating: 5,
    avatar: 'PS',
  },
  {
    name: 'Rahul Verma',
    role: 'NEET 2024 — Score 680/720',
    quote:
      'The study material is excellent and the mock tests are very similar to the actual exam. I highly recommend ABC Coaching to every NEET aspirant.',
    rating: 5,
    avatar: 'RV',
  },
  {
    name: 'Mrs. Anita Gupta',
    role: 'Parent of Class 10 student',
    quote:
      'My son\'s marks improved from 68% to 91% in just one year. The teachers give personal attention to every student. Truly the best decision we made.',
    rating: 5,
    avatar: 'AG',
  },
  {
    name: 'Sneha Kapoor',
    role: 'Class 12 CBSE — 97% (PCM)',
    quote:
      'Small batch size means the teacher actually knows your weak areas. I got personal attention that made all the difference in my board results.',
    rating: 5,
    avatar: 'SK',
  },
];

/* ── FAQs ───────────────────────────────────────────────── */
const faqs = [
  {
    q: 'What is the batch size?',
    a: 'We maintain a maximum of 20 students per batch to ensure personalised attention and quality instruction.',
  },
  {
    q: 'Are demo classes available?',
    a: 'Yes! We offer a completely free demo class for every course. Book yours today with zero commitment.',
  },
  {
    q: 'What are the class timings?',
    a: 'Batches run in the morning (7–9 AM), afternoon (2–4 PM), and evening (6–8 PM). Weekend batches are also available.',
  },
  {
    q: 'How are fees structured?',
    a: 'Fees vary by course and duration. We offer monthly, quarterly, and annual payment options. Contact us for the latest fee schedule.',
  },
  {
    q: 'Do you provide study material?',
    a: 'Yes, comprehensive study material including notes, practice sheets, and previous year papers are included in the fees.',
  },
  {
    q: 'Is there an online mode?',
    a: 'We offer both offline (classroom) and hybrid online modes. Students can attend live classes from home if needed.',
  },
];

/* ── Page ───────────────────────────────────────────────── */
export default function HomePage() {
  return (
    <>
      {/* ── HERO ─────────────────────────────────────── */}
      <section className="hero-gradient text-white py-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur text-white text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
              🎓 Admissions Open 2024–25 — Limited Seats Available!
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight mb-4">
              Join the Best Coaching Institute for{' '}
              <span className="text-yellow-300">Academic Success</span>
            </h1>
            <p className="text-blue-100 text-lg mb-8">
              Expert teachers &nbsp;|&nbsp; Proven results &nbsp;|&nbsp; Limited batch size
            </p>
            <div className="flex flex-wrap gap-4 mb-10">
              <Link
                href="/admissions"
                className="bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-bold px-6 py-3 rounded-lg transition shadow-lg"
              >
                Book Free Demo Class
              </Link>
              <a
                href={`https://wa.me/919876543210?text=${encodeURIComponent("Hi! I'm interested in ABC Coaching Classes. Please share details.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-500 hover:bg-green-400 text-white font-bold px-6 py-3 rounded-lg transition shadow-lg flex items-center gap-2"
              >
                <MessageCircle size={18} /> Chat on WhatsApp
              </a>
            </div>
            {/* Trust badges */}
            <div className="flex flex-wrap gap-3">
              {['CBSE / ICSE Board', 'IIT-JEE', 'NEET', 'Class 8–12'].map((t) => (
                <span key={t} className="text-xs bg-white/15 border border-white/30 rounded-full px-3 py-1">
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Inline admission form */}
          <div className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8 text-gray-900">
            <h2 className="text-xl font-bold mb-1 text-gray-800">Apply for Free Demo Class</h2>
            <p className="text-sm text-gray-500 mb-5">
              Fill the form and our counsellor will call you today.
            </p>
            <AdmissionForm compact />
          </div>
        </div>
      </section>

      {/* ── STATS ─────────────────────────────────────── */}
      <section className="bg-white border-b border-gray-100 py-12 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
          {stats.map(({ icon: Icon, value, label }) => (
            <div key={label} className="p-4">
              <div className="flex justify-center mb-2">
                <div className="bg-blue-50 p-2.5 rounded-full">
                  <Icon className="text-blue-600" size={22} />
                </div>
              </div>
              <div className="text-3xl font-extrabold text-blue-700">{value}</div>
              <div className="text-sm text-gray-500 mt-0.5">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── COURSES PREVIEW ───────────────────────────── */}
      <section className="bg-gray-50 py-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-blue-600 text-sm font-semibold uppercase tracking-wider">What We Teach</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold mt-2 text-gray-900">
              Courses Designed for Success
            </h2>
            <p className="text-gray-500 mt-3 max-w-xl mx-auto">
              Comprehensive programs for every stage of your academic journey.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {courses.map((c) => (
              <div
                key={c.title}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition border border-gray-100 flex flex-col"
              >
                <div className="text-4xl mb-3">{c.icon}</div>
                {c.badge && (
                  <span className={`inline-block text-xs font-bold px-2.5 py-1 rounded-full mb-3 w-fit ${c.badgeColor}`}>
                    {c.badge}
                  </span>
                )}
                <h3 className="font-bold text-gray-800 text-base mb-2">{c.title}</h3>
                <p className="text-gray-500 text-sm flex-1">{c.desc}</p>
                <Link
                  href="/courses"
                  className="mt-4 flex items-center gap-1 text-blue-600 text-sm font-semibold hover:gap-2 transition-all"
                >
                  Learn more <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/courses"
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-3 rounded-lg inline-block transition"
            >
              View All Courses
            </Link>
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ─────────────────────────────── */}
      <section className="bg-white py-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-blue-600 text-sm font-semibold uppercase tracking-wider">Why ABC Coaching</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold mt-2 mb-8 text-gray-900">
              The Smart Choice for Your Future
            </h2>
            <div className="space-y-4">
              {[
                ['Small Batch Guarantee', 'Max 20 students per batch — every student gets individual attention.'],
                ['IIT & NEET Expert Faculty', 'Teachers with IIT/NIT background and 10+ years of coaching experience.'],
                ['Proven Track Record', '500+ students placed in top colleges. Results speak louder than words.'],
                ['Comprehensive Study Material', 'Curated notes, mock tests & PYQ practice included at no extra cost.'],
                ['Regular Parent Updates', 'Weekly performance reports and monthly PTMs to track your child\'s progress.'],
                ['Doubt Sessions Daily', 'Dedicated daily doubt-clearing slots — no question goes unanswered.'],
              ].map(([title, desc]) => (
                <div key={title} className="flex gap-3">
                  <CheckCircle className="text-green-500 shrink-0 mt-0.5" size={20} />
                  <div>
                    <span className="font-semibold text-gray-800">{title}: </span>
                    <span className="text-gray-600 text-sm">{desc}</span>
                  </div>
                </div>
              ))}
            </div>
            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 rounded-lg transition"
            >
              More About Us <ArrowRight size={16} />
            </Link>
          </div>

          {/* Urgency box */}
          <div className="bg-gradient-to-br from-orange-50 to-red-50 border border-orange-200 rounded-2xl p-8">
            <div className="text-orange-600 font-bold text-sm uppercase tracking-wider mb-2">
              ⚠️ Hurry — Limited Seats!
            </div>
            <h3 className="text-2xl font-extrabold text-gray-900 mb-4">
              2024–25 Batches Filling Fast
            </h3>
            <div className="space-y-3 mb-6">
              {[
                'IIT-JEE Batch: 4 seats left',
                'NEET Batch: 6 seats left',
                'Class 11–12 Evening: 8 seats left',
                'Class 8–10 Morning: 5 seats left',
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 bg-white rounded-lg px-4 py-2.5 shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-red-500 shrink-0" />
                  <span className="text-sm font-medium text-gray-700">{item}</span>
                </div>
              ))}
            </div>
            <Link
              href="/admissions"
              className="block bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded-lg text-center transition"
            >
              Reserve Your Seat Today
            </Link>
          </div>
        </div>
      </section>

      {/* ── TOPPERS STRIP ─────────────────────────────── */}
      <section className="bg-blue-700 text-white py-12 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold mb-8">Our Star Performers 2024</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { name: 'Aryan Singh', exam: 'IIT-JEE', score: 'AIR 312' },
              { name: 'Kavya Mehta', exam: 'NEET', score: '695/720' },
              { name: 'Rohan Yadav', exam: 'Class 12 CBSE', score: '98.4%' },
              { name: 'Diya Sharma', exam: 'IIT-JEE', score: 'AIR 584' },
            ].map((t) => (
              <div key={t.name} className="bg-white/10 backdrop-blur rounded-xl p-4 border border-white/20">
                <div className="w-12 h-12 rounded-full bg-yellow-400 text-gray-900 font-black text-lg flex items-center justify-center mx-auto mb-3">
                  {t.name[0]}
                </div>
                <div className="font-bold">{t.name}</div>
                <div className="text-blue-200 text-xs">{t.exam}</div>
                <div className="text-yellow-300 font-extrabold text-lg mt-1">{t.score}</div>
              </div>
            ))}
          </div>
          <Link
            href="/results"
            className="mt-8 inline-flex items-center gap-2 bg-yellow-400 text-gray-900 font-bold px-6 py-3 rounded-lg hover:bg-yellow-300 transition"
          >
            View All Results <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* ── TESTIMONIALS ──────────────────────────────── */}
      <section className="bg-gray-50 py-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-blue-600 text-sm font-semibold uppercase tracking-wider">Student Reviews</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold mt-2 text-gray-900">
              What Our Students Say
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="flex gap-0.5 mb-3">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">&quot;{t.quote}&quot;</p>
                <div className="flex items-center gap-3 mt-auto">
                  <div className="w-9 h-9 rounded-full bg-blue-600 text-white text-sm font-bold flex items-center justify-center">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-800 text-sm">{t.name}</div>
                    <div className="text-gray-500 text-xs">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ───────────────────────────────────────── */}
      <section className="bg-white py-16 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-blue-600 text-sm font-semibold uppercase tracking-wider">Got Questions?</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold mt-2 text-gray-900">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="space-y-4">
            {faqs.map((f) => (
              <details
                key={f.q}
                className="group border border-gray-200 rounded-xl overflow-hidden"
              >
                <summary className="flex items-center justify-between px-5 py-4 cursor-pointer font-semibold text-gray-800 hover:bg-gray-50 transition list-none">
                  {f.q}
                  <ChevronDown
                    size={18}
                    className="text-gray-400 group-open:rotate-180 transition-transform"
                  />
                </summary>
                <div className="px-5 pb-4 text-gray-600 text-sm leading-relaxed border-t border-gray-100 pt-3">
                  {f.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── BOTTOM CTA ────────────────────────────────── */}
      <section className="bg-blue-600 py-16 px-4 sm:px-6 text-white text-center">
        <div className="max-w-2xl mx-auto">
          <BookOpen size={40} className="mx-auto mb-4 text-yellow-300" />
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
            Ready to Start Your Success Journey?
          </h2>
          <p className="text-blue-100 mb-8">
            Join 500+ students who transformed their academic performance with ABC Coaching Classes.
            Book a free demo class — no commitment required.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/admissions"
              className="bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-bold px-8 py-3 rounded-lg transition"
            >
              Book Free Demo Class
            </Link>
            <Link
              href="/contact"
              className="bg-white/10 border border-white/40 hover:bg-white/20 text-white font-bold px-8 py-3 rounded-lg transition"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
